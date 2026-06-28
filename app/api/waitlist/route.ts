import { google } from 'googleapis';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { email } = await req.json() as { email: string };

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return Response.json({ error: 'Invalid email' }, { status: 400 });
        }

        const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
        const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
        const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

        if (!spreadsheetId || !clientEmail || !privateKey) {
            console.error('Missing Google Sheets environment variables');
            return Response.json({ error: 'Server misconfiguration' }, { status: 500 });
        }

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
            range: 'Sheet1!A:B',      // adjust if your sheet tab has a different name
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[timestamp, email]],
            },
        });

        return Response.json({ success: true });
    } catch (err) {
        console.error('Waitlist API error:', err);
        return Response.json({ error: 'Internal server error' }, { status: 500 });
    }
}
