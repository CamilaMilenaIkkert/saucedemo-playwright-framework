import { test, expect, APIRequestContext } from '@playwright/test';

const BASE_URL = 'https://restful-booker.herokuapp.com';

const newBooking = {
    firstname: 'Camila',
    lastname: 'Ikkert',
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
    additionalneeds: 'Breakfast',
};

async function getToken(request: APIRequestContext): Promise<string> {
    const res = await request.post(`${BASE_URL}/auth`, {
        data: { username: 'admin', password: 'password123' },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    return body.token;
}

async function createBooking(request: APIRequestContext) {
    const res = await request.post(`${BASE_URL}/booking`, {
        data: newBooking,
        headers: { Accept: 'application/json' },
    });
    expect(res.status()).toBe(200);
    return res.json();
}

test.describe('API restful-booker', () => {
    test('listar reservas devuelve 200 y una lista', async ({ request }) => {
        const res = await request.get(`${BASE_URL}/booking`);

        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(Array.isArray(body)).toBe(true);
        expect(body.length).toBeGreaterThan(0);
        expect(body[0]).toHaveProperty('bookingid');
    });

    test('crear una reserva devuelve los datos enviados', async ({ request }) => {
        const created = await createBooking(request);

        expect(created).toHaveProperty('bookingid');
        expect(created.booking.firstname).toBe('Camila');
        expect(created.booking.lastname).toBe('Ikkert');
        expect(created.booking.totalprice).toBe(150);
        expect(created.booking.bookingdates.checkin).toBe('2027-01-10');
    });

    test('consultar una reserva creada devuelve sus datos', async ({ request }) => {
        const created = await createBooking(request);

        const res = await request.get(`${BASE_URL}/booking/${created.bookingid}`, {
            headers: { Accept: 'application/json' },
        });

        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body.firstname).toBe('Camila');
        expect(body.additionalneeds).toBe('Breakfast');
    });

    test('editar una reserva sin token devuelve 403', async ({ request }) => {
        const created = await createBooking(request);

        const res = await request.put(`${BASE_URL}/booking/${created.bookingid}`, {
            data: { ...newBooking, firstname: 'Otra' },
            headers: { Accept: 'application/json' },
        });

        expect(res.status()).toBe(403);
    });

    test('editar una reserva con token actualiza los datos', async ({ request }) => {
        const created = await createBooking(request);
        const token = await getToken(request);

        const res = await request.put(`${BASE_URL}/booking/${created.bookingid}`, {
            data: { ...newBooking, firstname: 'Maria', totalprice: 300 },
            headers: { Cookie: `token=${token}`, Accept: 'application/json' },
        });

        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body.firstname).toBe('Maria');
        expect(body.totalprice).toBe(300);
    });

    test('borrar una reserva la elimina', async ({ request }) => {
        const created = await createBooking(request);
        const token = await getToken(request);

        const del = await request.delete(`${BASE_URL}/booking/${created.bookingid}`, {
            headers: { Cookie: `token=${token}` },
        });
        expect(del.status()).toBe(201);

        const get = await request.get(`${BASE_URL}/booking/${created.bookingid}`);
        expect(get.status()).toBe(404);
    });

    test('login con credenciales incorrectas no devuelve token', async ({ request }) => {
        const res = await request.post(`${BASE_URL}/auth`, {
            data: { username: 'admin', password: 'incorrecta' },
        });

        const body = await res.json();
        expect(body).not.toHaveProperty('token');
        expect(body.reason).toBe('Bad credentials');
    });

    test('consultar una reserva inexistente devuelve 404', async ({ request }) => {
        const res = await request.get(`${BASE_URL}/booking/99999999`);

        expect(res.status()).toBe(404);
    });
});