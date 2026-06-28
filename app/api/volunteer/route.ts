import { google } from 'googleapis';
import { NextRequest } from 'next/server';

interface VolunteerPayload {
    name: string;
    email: string;
    phone?: string;
    expertise: string;
    message?: string;
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json() as VolunteerPayload;
        const { name, email, phone, expertise, message } = body;

        if (!name?.trim() || !email?.trim() || !expertise?.trim()) {
            return Response.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return Response.json({ error: 'Invalid email' }, { status: 400 });
        }

        const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
        const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
        const privateKey = process.env.GOOGLE_PRIVATE_KEY;

        if (!spreadsheetId || !clientEmail || !privateKey) {
            console.error('Missing Google Sheets environment variables');
            return Response.json({ error: 'Server misconfiguration' }, { status: 500 });
        }

        // Debug: verify the spreadsheet ID being used
        console.log('Using spreadsheet ID:', spreadsheetId.slice(0, 6) + '...' + spreadsheetId.slice(-6));
        console.log('Service account:', clientEmail);

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: clientEmail,
                private_key: privateKey,
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth });

        const timestamp = new Date().toLocaleString('ar-SA', { timeZone: 'Asia/Aden' });

        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range: 'Sheet1!A:F',   // Timestamp | الاسم | البريد | الهاتف | التطوع | الرسالة
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[
                    timestamp,
                    name,
                    email,
                    phone || '',
                    expertise,
                    message || '',
                ]],
            },
        });

        return Response.json({ success: true });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('Volunteer API error:', message);
        return Response.json({ error: 'Internal server error', detail: message }, { status: 500 });
    }
}
