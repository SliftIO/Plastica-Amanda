import { NextResponse } from 'next/server';
import { getAvailableSlots, createEvent } from '@/lib/google-calendar';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const dateParam = searchParams.get('date');

    if (!dateParam) {
      return NextResponse.json({ error: 'Date parameter is required' }, { status: 400 });
    }

    const date = new Date(dateParam);

    // Validate date
    if (isNaN(date.getTime())) {
      return NextResponse.json({ error: 'Invalid date parameter' }, { status: 400 });
    }

    const slots = await getAvailableSlots(date);

    return NextResponse.json({ slots });
  } catch (error) {
    console.error('Error fetching calendar availability:', error);
    return NextResponse.json(
      { error: 'Failed to fetch availability' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, interest, message, date, time } = body;

    if (!name || !email || !date || !time) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Parse date and time to create start/end Date objects
    // Expected format: date="2023-10-27", time="14:30"
    // But incoming date might be ISO string or local date string

    // Let's assume the frontend sends a clear ISO date or YYYY-MM-DD
    // And time as HH:MM

    // Construct start DateTime
    // Using the date string directly might be risky due to timezones if not handled carefully.
    // Assuming 'date' is YYYY-MM-DD and 'time' is HH:MM

    // Ideally, pass ISO string for start and end, or handle timezone on server.
    // For simplicity, let's try to construct it.

    const [hours, minutes] = time.split(':').map(Number);
    const startDate = new Date(date); // This interprets as UTC if ISO, or local if YYYY-MM-DD (browser dependent usually, but on server node it might be UTC)

    // Better approach:
    // Create a date object from the date string, then set hours/minutes

    // NOTE: In a real production app, handling timezones is critical. 
    // Here we assume the clinic is in a specific timezone (e.g., America/Sao_Paulo).
    // The Google Calendar API handles timezones well if we pass them.

    // Let's combine date and time.
    // If date comes as "2024-05-20T00:00:00.000Z", we take the YMD part.

    const dateObj = new Date(date);
    const year = dateObj.getFullYear();
    const month = dateObj.getMonth();
    const day = dateObj.getDate();

    const startDateTime = new Date(year, month, day, hours, minutes);
    const endDateTime = new Date(year, month, day, hours, minutes + 30); // 30 min appointment

    const event = await createEvent({
      summary: `Consulta: ${name} - ${interest}`,
      description: `
        Nome: ${name}
        Email: ${email}
        Telefone: ${phone}
        Interesse: ${interest}
        Mensagem: ${message}
      `,
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: 'America/Sao_Paulo', // Adjust as needed
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: 'America/Sao_Paulo',
      },
      attendees: [
        { email: email },
      ],
    });

    return NextResponse.json({
      success: true,
      eventId: event.id,
      link: event.htmlLink
    });

  } catch (error) {
    console.error('Error creating calendar event:', error);
    return NextResponse.json(
      { error: 'Failed to create appointment' },
      { status: 500 }
    );
  }
}
