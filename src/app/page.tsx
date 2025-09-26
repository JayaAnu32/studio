import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function Home() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>FD/Lump Sum Calculator</CardTitle>
          <CardDescription>
            Calculate the maturity value and total interest earned for your fixed
            deposit or lump sum investment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Calculator form will go here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
