import { dockerLoginCommand, MASKED_PASSWORD } from '../../utils/dockerLogin';

const login = { server: 'r.example.com', username: '_json_key_base64', password: "a'b$c", image: 'r.example.com/ns/my-image:latest', expires_at: null };

test('the shell never reads the password', () => {
    expect(dockerLoginCommand(login)).toBe(`printf '%s' 'a'\\''b$c' | docker login r.example.com --username '_json_key_base64' --password-stdin`);
});

test('the displayed command hides the password', () => {
    expect(dockerLoginCommand(login, MASKED_PASSWORD)).not.toContain('b$c');
});
