import { useState } from 'react';
import { useGetAllDisposalCenters } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import DisposalCenterCard from '../components/DisposalCenterCard';
import { Loader2, Search, MapPin } from 'lucide-react';

export default function DisposalCentersPage() {
  const { data: centers, isLoading } = useGetAllDisposalCenters();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCenters = centers?.filter((center) => {
    const query = searchQuery.toLowerCase();
    return (
      center.name.toLowerCase().includes(query) ||
      center.address.toLowerCase().includes(query) ||
      center.acceptedItems.some((item) => item.toLowerCase().includes(query))
    );
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Disposal Centers</h1>
        <p className="text-muted-foreground mb-8">
          Find local e-waste collection points and recycling centers near you.
        </p>

        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name, location, or accepted items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredCenters && filteredCenters.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCenters.map((center, index) => (
              <DisposalCenterCard key={index} center={center} />
            ))}
          </div>
        ) : centers && centers.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="pt-6">
              <MapPin className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <CardTitle className="mb-2">No Centers Available</CardTitle>
              <CardDescription>
                Disposal centers will be added soon. Check back later!
              </CardDescription>
            </CardContent>
          </Card>
        ) : (
          <Card className="text-center py-12">
            <CardContent className="pt-6">
              <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <CardTitle className="mb-2">No Results Found</CardTitle>
              <CardDescription>
                Try adjusting your search query to find disposal centers.
              </CardDescription>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
