import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smartphone, Laptop, Battery, Cable, Recycle, Leaf, TrendingUp } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const deviceTypes = [
    { icon: Smartphone, label: 'Smartphones', description: 'Old phones and tablets' },
    { icon: Laptop, label: 'Computers', description: 'Laptops, desktops, monitors' },
    { icon: Battery, label: 'Batteries', description: 'All types of batteries' },
    { icon: Cable, label: 'Cables & Accessories', description: 'Chargers, cables, peripherals' },
  ];

  const benefits = [
    {
      icon: Recycle,
      title: 'Proper Recycling',
      description: 'Ensure your electronics are recycled responsibly and safely.',
      image: '/assets/generated/recycle-tech-icon.dim_128x128.png',
    },
    {
      icon: Leaf,
      title: 'Environmental Impact',
      description: 'Reduce toxic waste and conserve natural resources for future generations.',
      image: '/assets/generated/impact-icon.dim_128x128.png',
    },
    {
      icon: TrendingUp,
      title: 'Track Your Impact',
      description: 'Monitor your contribution to a cleaner, more sustainable planet.',
      image: '/assets/generated/devices-icon.dim_128x128.png',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section 
        className="relative w-full py-20 md:py-32 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(/assets/generated/hero-ewaste.dim_1200x600.png)',
          backgroundBlendMode: 'overlay',
          backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              Dispose E-Waste Responsibly
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100 drop-shadow">
              Track your electronic waste disposal, find recycling centers, and make a positive impact on our environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate({ to: '/submit' })}
                className="text-lg px-8"
              >
                Get Started
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => navigate({ to: '/centers' })}
                className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
              >
                Find Centers
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is E-Waste Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-foreground">
              What is E-Waste?
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Electronic waste (e-waste) refers to discarded electrical or electronic devices. 
              Improper disposal can release toxic substances into the environment, harming ecosystems and human health.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {deviceTypes.map((device) => (
                <Card key={device.label} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 w-fit">
                      <device.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{device.label}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{device.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Why Proper E-Waste Disposal Matters
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4">
                    <img 
                      src={benefit.image} 
                      alt={benefit.title}
                      className="h-24 w-24 object-contain"
                    />
                  </div>
                  <CardTitle className="text-xl text-center">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of users who are making responsible e-waste disposal choices. 
            Start tracking your impact today.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => navigate({ to: '/submit' })}
            className="text-lg px-8"
          >
            Submit Your First Item
          </Button>
        </div>
      </section>
    </div>
  );
}
