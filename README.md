# React Component Library

Сучасна бібліотека React компонентів, створена з використанням TypeScript та Tailwind CSS.

## Встановлені залежності

- React 19
- TypeScript
- Tailwind CSS
- Vite
- Redux Toolkit
- React Hook Form
- Formik
- Yup

## Структура проекту

```
src/
├── components/
│   ├── Alert.tsx           # Компонент для відображення повідомлень
│   ├── Badge.tsx           # Компонент для відображення значків
│   ├── Button.tsx          # Універсальний компонент кнопки
│   ├── Card.tsx            # Компонент картки з підтримкою дій
│   ├── Form.tsx            # Динамічний компонент форми
│   ├── Grid.tsx            # Система сітки для розміщення
│   ├── Header.tsx          # Компонент заголовка з навігацією
│   ├── Input.tsx           # Компонент поля вводу
│   ├── Layout.tsx          # Компонент макета
│   ├── Loading.tsx         # Компонент індикатора завантаження
│   ├── Modal.tsx           # Модальне вікно
│   └── index.tsx           # Експорт всіх компонентів
├── App.tsx                 # Головний компонент додатка
└── main.tsx               # Точка входу
```

## Компоненти

### Header
Адаптивний компонент заголовка з підтримкою пошуку та навігації.

```tsx
import { Header } from './components';

<Header 
  title="My App" 
  showSearch={true}
  onSearchChange={(value) => console.log(value)}
/>
```

### Button
Універсальний компонент кнопки з різними варіантами стилів.

```tsx
import { Button } from './components';

<Button 
  variant="primary" 
  size="lg"
  loading={false}
  onClick={() => {}}
>
  Click me
</Button>
```

### Card
Компонент картки для відображення контенту з підтримкою дій.

```tsx
import { Card, CardActions, CardButton } from './components';

<Card
  title="Card Title"
  subtitle="Card Subtitle"
  content="Card content"
  imageUrl="path/to/image.jpg"
  variant="elevated"
  actions={
    <CardActions>
      <CardButton variant="primary">Action</CardButton>
    </CardActions>
  }
/>
```

### Form
Динамічний компонент форми з валідацією.

```tsx
import { Form } from './components';

const fields = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    required: true
  }
];

<Form
  title="Contact Form"
  fields={fields}
  onSubmit={(data) => console.log(data)}
/>
```

### Modal
Модальне вікно з підтримкою різних розмірів.

```tsx
import { Modal, ModalFooter } from './components';

<Modal
  isOpen={true}
  onClose={() => {}}
  title="Modal Title"
  size="md"
>
  Modal content
  <ModalFooter>
    <Button>Close</Button>
  </ModalFooter>
</Modal>
```

### Input
Компонент поля вводу з підтримкою іконок та валідації.

```tsx
import { Input } from './components';

<Input
  label="Search"
  placeholder="Type here..."
  icon={<SearchIcon />}
  error="Error message"
  required
/>
```

### Grid & Layout
Система сітки та макета для організації контенту.

```tsx
import { Layout, Grid, GridItem } from './components';

<Layout maxWidth="xl">
  <Grid cols={3} gap="lg" responsive={{ sm: 1, md: 2 }}>
    <GridItem colSpan={2}>Content</GridItem>
    <GridItem>Sidebar</GridItem>
  </Grid>
</Layout>
```

### Alert
Компонент для відображення повідомлень.

```tsx
import { Alert } from './components';

<Alert 
  variant="success" 
  title="Success"
  closable
  onClose={() => {}}
>
  Operation completed successfully!
</Alert>
```

### Badge
Компонент для відображення значків.

```tsx
import { Badge } from './components';

<Badge 
  variant="primary" 
  size="md"
  removable
  onRemove={() => {}}
>
  New
</Badge>
```

### Loading
Індикатор завантаження з підтримкою повноекранного режиму.

```tsx
import { Loading } from './components';

<Loading 
  size="lg" 
  color="blue"
  text="Loading..."
  fullScreen
/>
```

## Запуск проекту

```bash
# Встановлення залежностей
npm install

# Запуск сервера розробки
npm run dev

# Збірка для продакшену
npm run build
```

## Особливості

- ✅ Повністю адаптивний дизайн
- ✅ TypeScript підтримка
- ✅ Tailwind CSS стилізація
- ✅ Доступність (a11y)
- ✅ Темна тема готова
- ✅ Підтримка SSR
- ✅ Оптимізована продуктивність

## Автор

Створено з ❤️ для сучасної веб-розробки
