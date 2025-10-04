import { defineConfig } from 'vite'

export default defineConfig({
    tests: {
        globals: true,
        reporters: 'verbose',

        poll: "forks",
        poolOptions: {
            forks: {
                sigleFork: true,
            },
        }
    }
})