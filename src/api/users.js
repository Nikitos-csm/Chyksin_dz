export const API_URL = 'https://randomuser.me/api/?results=100&seed=users&nat=us,ca,de,gb,fr,es';

export async function fetchUsers() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`Ошибка запроса: ${res.status}`);
  const data = await res.json();
  return data.results.map((u) => ({
    id: u.login.uuid,
    name: `${u.name.first} ${u.name.last}`,
    gender: u.gender,
    age: u.dob.age,
    email: u.email,
    phone: u.phone,
    cell: u.cell,
    country: u.location.country,
    state: u.location.state,
    address: `${u.location.street.number} ${u.location.street.name}, ${u.location.city}, ${u.location.state}, ${u.location.postcode}, ${u.location.country}`,
    registered: new Date(u.registered.date).toLocaleDateString('ru-RU'),
    photo: u.picture.large,
  }));
}
