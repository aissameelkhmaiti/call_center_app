import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

const echo = new Echo({
    broadcaster: 'pusher',
    key: '53ba51bd61448c2567fe',  // ta clé pusher
    cluster: 'eu',
    forceTLS: true,
    encrypted: true,
    authEndpoint: 'http://ton-backend.test/broadcasting/auth', 
    auth: {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`, // si tu utilises JWT ou autre
      },
    },
});

export default echo;
