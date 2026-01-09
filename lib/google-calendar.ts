import { google } from 'googleapis';

// Interface for Calendar Event
export interface CalendarEvent {
  summary: string;
  description: string;
  start: {
    dateTime: string;
    timeZone?: string;
  };
  end: {
    dateTime: string;
    timeZone?: string;
  };
  attendees?: { email: string }[];
}

// Interface for Busy Slots
export interface BusySlot {
  start: string;
  end: string;
}

const SCOPES = ['https://www.googleapis.com/auth/calendar', 'https://www.googleapis.com/auth/calendar.events'];

// Environment variables should be set in .env.local
// GOOGLE_CLIENT_EMAIL
// GOOGLE_PRIVATE_KEY
// GOOGLE_CALENDAR_ID

const getAuthClient = () => {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'); // Fix for multiline key in env vars

  if (!clientEmail || !privateKey) {
    console.warn('Google Calendar credentials not found. Using mock mode.');
    return null;
  }

  return new google.auth.JWT(
    clientEmail,
    undefined,
    privateKey,
    SCOPES
  );
};

const calendar = google.calendar('v3');
const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary';

/**
 * Get busy slots for a given time range
 */
export async function getBusySlots(timeMin: Date, timeMax: Date): Promise<BusySlot[]> {
  const auth = getAuthClient();
  
  if (!auth) {
    // Return empty array or mock data if no credentials
    return [];
  }

  try {
    const response = await calendar.freebusy.query({
      auth,
      requestBody: {
        timeMin: timeMin.toISOString(),
        timeMax: timeMax.toISOString(),
        items: [{ id: calendarId }],
      },
    });

    const busy = response.data.calendars?.[calendarId]?.busy || [];
    
    return busy.map(item => ({
      start: item.start || '',
      end: item.end || '',
    })).filter(item => item.start && item.end);

  } catch (error) {
    console.error('Error fetching free/busy:', error);
    throw error;
  }
}

/**
 * Create a new calendar event
 */
export async function createEvent(event: CalendarEvent) {
  const auth = getAuthClient();

  if (!auth) {
    console.warn('Mocking event creation due to missing credentials');
    return {
      id: 'mock-event-id-' + Date.now(),
      htmlLink: '#',
      status: 'confirmed'
    };
  }

  try {
    const response = await calendar.events.insert({
      auth,
      calendarId,
      requestBody: event,
    });

    return response.data;
  } catch (error) {
    console.error('Error creating event:', error);
    throw error;
  }
}

/**
 * Generate available time slots based on busy times
 * This is a helper to merge business logic (9-18h) with calendar availability
 */
export async function getAvailableSlots(date: Date): Promise<{ time: string, available: boolean }[]> {
  // Set time range for the whole day
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  // Get busy slots from Google Calendar
  let busySlots: BusySlot[] = [];
  try {
    busySlots = await getBusySlots(startOfDay, endOfDay);
  } catch (e) {
    console.warn('Failed to fetch busy slots, assuming fully available:', e);
  }

  const slots: { time: string, available: boolean }[] = [];
  const dayOfWeek = date.getDay();

  // Basic Business Logic (can be customized)
  // Sunday = 0, Saturday = 6
  if (dayOfWeek === 0) return []; // Closed on Sunday
  if (dayOfWeek === 6) return []; // Closed on Saturday (or by appointment only)

  // Generate slots every 30 mins from 9:00 to 18:00
  for (let hour = 9; hour < 18; hour++) {
    const hourStr = hour.toString().padStart(2, "0");
    
    // :00 slot
    const slot1Start = new Date(date);
    slot1Start.setHours(hour, 0, 0, 0);
    const slot1End = new Date(date);
    slot1End.setHours(hour, 30, 0, 0);
    
    // :30 slot
    const slot2Start = new Date(date);
    slot2Start.setHours(hour, 30, 0, 0);
    const slot2End = new Date(date);
    slot2End.setHours(hour + 1, 0, 0, 0);

    // Check availability for :00
    const isBusy1 = busySlots.some(busy => {
      const busyStart = new Date(busy.start);
      const busyEnd = new Date(busy.end);
      return (slot1Start < busyEnd && slot1End > busyStart);
    });

    slots.push({ time: `${hourStr}:00`, available: !isBusy1 });

    // Check availability for :30 (only if before 17:30 or closing time)
    if (hour < 18) { // Assuming last slot starts at 17:30? Or maybe 17:00?
      // Logic in original file was: if (hour < 17) for :30 slots. 
      // Meaning last slot is 16:30? Or 17:00? 
      // Original code:
      // for (let hour = 9; hour < 18; hour++) {
      //   const time = `${hour.toString().padStart(2, "0")}:00`
      //   slots.push({ time, available: true })
      //   if (hour < 17) {
      //     const halfTime = `${hour.toString().padStart(2, "0")}:30`
      //     slots.push({ time: halfTime, available: true })
      //   }
      // }
      // This means 17:00 is generated, but 17:30 is NOT. 
      // So last appointment is 17:00-17:30? Or 17:00-18:00?
      // If hour < 17, then for hour=17, it runs the loop but skips the if.
      // So 17:00 is added. 17:30 is skipped.
      
      const isBusy2 = busySlots.some(busy => {
        const busyStart = new Date(busy.start);
        const busyEnd = new Date(busy.end);
        return (slot2Start < busyEnd && slot2End > busyStart);
      });

      if (hour < 17) {
         slots.push({ time: `${hourStr}:30`, available: !isBusy2 });
      }
    }
  }

  return slots;
}
