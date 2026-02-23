import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { DisposalCenter } from '../backend';
import { MapPin, Phone } from 'lucide-react';

interface DisposalCenterCardProps {
  center: DisposalCenter;
}

export default function DisposalCenterCard({ center }: DisposalCenterCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="text-xl">{center.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <span>{center.address}</span>
        </div>
        
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <span>{center.contactDetails}</span>
        </div>
        
        <div>
          <p className="text-sm font-medium mb-2 text-foreground">Accepted Items:</p>
          <div className="flex flex-wrap gap-2">
            {center.acceptedItems.map((item, index) => (
              <Badge key={index} variant="secondary">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
