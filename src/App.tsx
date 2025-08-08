import React, { useState } from 'react';
import './App.css';
import { 
  Header, 
  Card, 
  CardActions, 
  CardButton, 
  Form, 
  Button, 
  Modal, 
  ModalFooter,
  Input,
  Layout,
  Grid,
  Loading,
  Alert,
  Badge
} from './components';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Example form fields
  const contactFormFields = [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text' as const,
      required: true,
      placeholder: 'Enter your full name'
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email' as const,
      required: true,
      placeholder: 'Enter your email'
    },
    {
      name: 'subject',
      label: 'Subject',
      type: 'select' as const,
      required: true,
      options: ['General Inquiry', 'Support', 'Feedback', 'Other']
    },
    {
      name: 'message',
      label: 'Message',
      type: 'textarea' as const,
      required: true,
      placeholder: 'Enter your message here...'
    }
  ];

  const handleFormSubmit = (data: Record<string, string>) => {
    console.log('Form submitted:', data);
    alert('Form submitted successfully!');
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    console.log('Search term:', value);
  };

  const sampleCards = [
    {
      id: 1,
      title: 'Modern Web Development',
      subtitle: 'Learn the latest technologies',
      content: 'Discover modern web development practices with React, TypeScript, and Tailwind CSS. Build responsive and interactive applications.',
      imageUrl: 'https://picsum.photos/400/200?random=1'
    },
    {
      id: 2,
      title: 'UI/UX Design',
      subtitle: 'Create beautiful interfaces',
      content: 'Master the art of user interface and user experience design. Learn to create intuitive and aesthetically pleasing applications.',
      imageUrl: 'https://picsum.photos/400/200?random=2'
    },
    {
      id: 3,
      title: 'Backend Development',
      subtitle: 'Build robust APIs',
      content: 'Develop scalable backend systems and APIs. Learn about databases, server architecture, and cloud deployment.',
      imageUrl: 'https://picsum.photos/400/200?random=3'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header 
        title="My React App" 
        showSearch={true}
        onSearchChange={handleSearch}
      />

      {/* Test Tailwind Styles */}
      <div className="bg-red-500 text-white p-4 m-4 rounded-lg">
        <p className="text-xl font-bold">🎨 Tailwind Test: If you see this with red background, Tailwind works!</p>
      </div>

      {/* Main Content */}
      <Layout>
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Our Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience modern web development with our beautifully crafted components
            built with React, TypeScript, and Tailwind CSS.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => setIsModalOpen(true)}
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => {
                setIsLoading(true);
                setTimeout(() => setIsLoading(false), 3000);
              }}
            >
              Demo Loading
            </Button>
          </div>
        </div>

        {/* Cards Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our Services
          </h2>
          <Grid 
            cols={1} 
            gap="lg"
            responsive={{
              md: 2,
              lg: 3
            }}
          >
            {sampleCards.map((card) => (
              <Card
                key={card.id}
                title={card.title}
                subtitle={card.subtitle}
                content={card.content}
                imageUrl={card.imageUrl}
                variant="elevated"
                actions={
                  <CardActions>
                    <CardButton variant="primary" size="sm">
                      Learn More
                    </CardButton>
                    <CardButton variant="outline" size="sm">
                      View Details
                    </CardButton>
                  </CardActions>
                }
              />
            ))}
          </Grid>
        </div>

        {/* Form Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Contact Us
          </h2>
          <Layout maxWidth="2xl">
            <Form
              title="Send us a message"
              fields={contactFormFields}
              onSubmit={handleFormSubmit}
              submitButtonText="Send Message"
            />
          </Layout>
        </div>

        {/* Input Examples */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Input Examples
          </h2>
          <Layout maxWidth="2xl">
            <Grid 
              cols={1} 
              gap="lg"
              responsive={{
                md: 2
              }}
            >
              <Input
                label="Search"
                placeholder="Search..."
                icon={
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />
              <Input
                label="Email"
                type="email"
                placeholder="your@email.com"
                required
                helperText="We'll never share your email"
              />
            </Grid>
          </Layout>
        </div>

        {/* Additional Components */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Additional Components
          </h2>
          <Layout maxWidth="2xl">
            <Grid cols={1} gap="lg">
              {/* Alerts */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Alerts</h3>
                <Grid cols={1} gap="md">
                  <Alert variant="info" title="Information">
                    This is an informational message with some details.
                  </Alert>
                  <Alert variant="success" title="Success">
                    Your action was completed successfully!
                  </Alert>
                  <Alert variant="warning" title="Warning">
                    Please review your input before proceeding.
                  </Alert>
                  <Alert variant="error" title="Error" closable onClose={() => console.log('Alert closed')}>
                    Something went wrong. Please try again.
                  </Alert>
                </Grid>
              </div>

              {/* Badges */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Badges</h3>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="primary">Primary</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="error">Error</Badge>
                  <Badge variant="info" rounded>Info</Badge>
                  <Badge variant="secondary" size="lg">Large</Badge>
                  <Badge variant="primary" removable onRemove={() => console.log('Badge removed')}>
                    Removable
                  </Badge>
                </div>
              </div>

              {/* Loading States */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Loading States</h3>
                <Grid cols={1} gap="md" responsive={{ sm: 2, md: 3 }}>
                  <div className="p-4 border rounded-lg">
                    <Loading size="sm" text="Small Loading" />
                  </div>
                  <div className="p-4 border rounded-lg">
                    <Loading size="md" color="green" text="Medium Loading" />
                  </div>
                  <div className="p-4 border rounded-lg">
                    <Loading size="lg" color="purple" text="Large Loading" />
                  </div>
                </Grid>
              </div>
            </Grid>
          </Layout>
        </div>
      </Layout>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Welcome!"
        size="md"
      >
        <div className="text-center">
          <p className="text-gray-600 mb-6">
            Thank you for your interest in our platform. This is a modal example 
            built with our custom components.
          </p>
          <ModalFooter>
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => setIsModalOpen(false)}
            >
              Get Started
            </Button>
          </ModalFooter>
        </div>
      </Modal>

      {/* Full Screen Loading */}
      {isLoading && (
        <Loading 
          fullScreen 
          size="lg" 
          color="blue" 
          text="Loading demo..." 
        />
      )}
    </div>
  );
};

export default App;
