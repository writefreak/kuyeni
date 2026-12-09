"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { AdminProduct } from "../../data/adminMockData";
import type { CategoryItem } from "../../data/storeData";

export const description = "A bar chart";

const chartConfig = {
  productCount: {
    label: "Products",
    color: "#c54b12",
  },
} satisfies ChartConfig;

interface TopProductsChartProps {
  products: AdminProduct[];
  categories: CategoryItem[];
}

export function TopProductsChart({
  products,
  categories,
}: TopProductsChartProps) {
  const chartData = categories.map((category) => ({
    category: category.name,
    productCount: products.filter(
      (product) => product.categoryId === category.id,
    ).length,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Products by category</CardTitle>
        <CardDescription className="text-xs">
          Total products in each category
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar
              dataKey="productCount"
              fill="var(--color-productCount)"
              radius={8}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col bg-linear-to-bl from-accent/8 via-transparent to-accent/5  items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium font-sans">
          {products.length} products across {categories.length} categories{" "}
        </div>
        <div className="leading-none text-muted-foreground text-xs">
          Includes products currently hidden from shoppers
        </div>
      </CardFooter>
    </Card>
  );
}
