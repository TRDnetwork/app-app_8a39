import '../src/tokens/typography.ts'; // Import fonts if needed
import '../index.css'; // Global styles

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  backgrounds: {
    default: 'beige',
    values: [
      { name: 'beige', value: '#faf8f5' },
      { name: 'dark', value: '#1a2e1a' },
    ],
  },
  layout: 'centered',
};