import { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LoginFormComponent } from '../app/auth/Login-Form';
import { fn } from 'storybook/test';

const meta: Meta<LoginFormComponent> = {
  title: 'Forms/LoginForm',
  component: LoginFormComponent,
  decorators: [
    moduleMetadata({
      providers: [],
    }),
  ],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<LoginFormComponent>;

export const Default: Story = {
  args: {
    submit: () => fn(),
  },
};
