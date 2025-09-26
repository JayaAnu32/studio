"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Pie, PieChart, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const formSchema = z.object({
  principal: z.coerce.number().positive({ message: "Principal must be positive." }),
  tenure: z.coerce.number().positive({ message: "Tenure must be positive." }),
  tenureUnit: z.enum(["years", "months"]),
  rate: z.coerce.number().positive({ message: "Interest rate must be positive." }),
  compoundingFrequency: z.enum(["annually", "half-yearly", "quarterly", "monthly"]),
});

type FormData = z.infer<typeof formSchema>;

type CalculationResult = {
  maturityValue: number;
  totalInterest: number;
  totalInvestment: number;
};

export function FdCalculator() {
  const [result, setResult] = useState<CalculationResult | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      principal: 200000,
      tenure: 5,
      tenureUnit: "years",
      rate: 6.5,
      compoundingFrequency: "quarterly",
    },
  });

  function onSubmit(values: FormData) {
    const { principal, tenure, tenureUnit, rate, compoundingFrequency } = values;

    const n = {
      annually: 1,
      "half-yearly": 2,
      quarterly: 4,
      monthly: 12,
    }[compoundingFrequency];

    const t = tenureUnit === "years" ? tenure : tenure / 12;
    const r = rate / 100;

    const maturityValue = principal * Math.pow(1 + r / n, n * t);
    const totalInterest = maturityValue - principal;

    setResult({
      maturityValue,
      totalInterest,
      totalInvestment: principal,
    });
  }
  
  const chartData = result ? [
    { name: "Principal", value: result.totalInvestment },
    { name: "Interest", value: result.totalInterest },
  ] : [];

  const COLORS = ["hsl(var(--chart-2))", "hsl(var(--chart-1))"];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="principal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>FD Amount (₹)</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-2">
              <FormField
                control={form.control}
                name="tenure"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>FD Period</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tenureUnit"
                render={({ field }) => (
                  <FormItem className="self-end">
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                       <FormControl>
                         <SelectTrigger className="h-12 text-base md:text-lg">
                           <SelectValue placeholder="Select unit" />
                         </SelectTrigger>
                       </FormControl>
                       <SelectContent>
                         <SelectItem value="years">Years</SelectItem>
                         <SelectItem value="months">Months</SelectItem>
                       </SelectContent>
                     </Select>
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="rate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interest Rate (%)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="compoundingFrequency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Compounding Frequency</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-12 text-base md:text-lg">
                        <SelectValue placeholder="Select compounding frequency" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                      <SelectItem value="half-yearly">Half-yearly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" className="w-full md:w-auto" size="lg">Calculate</Button>
        </form>
      </Form>

      {result && (
        <div className="mt-8">
          <Separator />
          <div className="grid grid-cols-1 gap-8 pt-8 md:grid-cols-2">
            <div className="space-y-4">
               <Card>
                <CardHeader>
                  <CardTitle>Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-lg">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Investment</span>
                        <span className="font-medium">{formatCurrency(result.totalInvestment)}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Interest</span>
                        <span className="font-medium">{formatCurrency(result.totalInterest)}</span>
                    </div>
                     <div className="flex justify-between font-bold text-xl">
                        <span>Maturity Value</span>
                        <span>{formatCurrency(result.maturityValue)}</span>
                    </div>
                </CardContent>
              </Card>
            </div>
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Investment Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            nameKey="name"
                          >
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value: number) => formatCurrency(value)} />
                          <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
