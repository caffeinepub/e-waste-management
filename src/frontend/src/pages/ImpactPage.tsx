import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUserImpactStats } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import ImpactStatsCard from '../components/ImpactStatsCard';
import { Loader2, TrendingUp, Leaf, Package } from 'lucide-react';

export default function ImpactPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();
  const { data: stats, isLoading } = useGetUserImpactStats();

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto text-center">
          <CardHeader>
            <CardTitle>Authentication Required</CardTitle>
            <CardDescription>
              Please log in to view your environmental impact.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate({ to: '/' })}>
              Go to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const totalItems = stats ? Number(stats.totalItemsDisposed) : 0;
  const environmentalImpact = stats ? Number(stats.estimatedEnvironmentalImpact) : 0;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">My Environmental Impact</h1>
        <p className="text-muted-foreground mb-8">
          Track your contribution to a cleaner, more sustainable planet.
        </p>

        {isLoading ? (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <ImpactStatsCard
                icon={Package}
                title="Items Disposed"
                value={totalItems.toString()}
                description="Total e-waste items properly recycled"
              />
              <ImpactStatsCard
                icon={Leaf}
                title="CO₂ Prevented"
                value={`${environmentalImpact} kg`}
                description="Estimated carbon emissions prevented"
              />
              <ImpactStatsCard
                icon={TrendingUp}
                title="Impact Score"
                value={totalItems > 0 ? 'Active' : 'Getting Started'}
                description="Your environmental contribution level"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Why Your Impact Matters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2 text-foreground">Environmental Benefits</h3>
                  <p className="text-muted-foreground">
                    By properly disposing of {totalItems} item{totalItems !== 1 ? 's' : ''}, you've helped prevent toxic materials 
                    from entering landfills and waterways. E-waste contains valuable materials that can be recovered and reused, 
                    reducing the need for mining new resources.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-foreground">Carbon Impact</h3>
                  <p className="text-muted-foreground">
                    Your responsible disposal has prevented an estimated {environmentalImpact} kg of CO₂ emissions. 
                    This is equivalent to the carbon absorbed by several trees over a year, contributing to the fight against climate change.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-foreground">Keep Going!</h3>
                  <p className="text-muted-foreground">
                    Every item you recycle makes a difference. Continue tracking your e-waste disposal to maximize your positive impact 
                    on the environment and inspire others to do the same.
                  </p>
                </div>
              </CardContent>
            </Card>

            {totalItems === 0 && (
              <div className="mt-8 text-center">
                <Button onClick={() => navigate({ to: '/submit' })} size="lg">
                  Submit Your First Item
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
