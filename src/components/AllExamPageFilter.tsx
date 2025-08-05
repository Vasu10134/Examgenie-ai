import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp, Filter } from "lucide-react";

interface Category {
  id: string;
  name: string;
  count: number;
}

interface CategoryFilterProps {
  categories: Category[];
  selectedCategories: string[];
  onCategoryChange: (categoryId: string, checked: boolean) => void;
}

export function CategoryFilter({ categories, selectedCategories, onCategoryChange }: CategoryFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const selectedCount = selectedCategories.length;

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // On desktop, always show expanded
  const shouldShowContent = !isMobile || isExpanded;

  return (
    <Card className="bg-gradient-card shadow-card border-border/50">
      <CardHeader 
        className={`pb-3 ${isMobile ? 'cursor-pointer' : ''}`}
        onClick={() => isMobile && setIsExpanded(!isExpanded)}
      >
        <CardTitle className="text-lg font-semibold text-foreground flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            <span>Filter by Category</span>
            {selectedCount > 0 && (
              <Badge variant="default" className="text-xs">
                {selectedCount}
              </Badge>
            )}
          </div>
          {isMobile && (
            <div>
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </div>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent 
        className={`space-y-3 transition-all duration-200 ${
          shouldShowContent 
            ? 'max-h-96 opacity-100 pb-4 overflow-y-auto' 
            : 'max-h-0 opacity-0 pb-0 overflow-hidden'
        }`}
      >
        {categories.map((category) => (
          <div key={category.id} className="flex items-center justify-between space-x-3 group">
            <div className="flex items-center space-x-3">
              <Checkbox
                id={category.id}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={(checked) => 
                  onCategoryChange(category.id, checked as boolean)
                }
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <label
                htmlFor={category.id}
                className="text-sm font-medium text-foreground cursor-pointer group-hover:text-primary transition-colors"
              >
                {category.name}
              </label>
            </div>
            <Badge variant="secondary" className="text-xs">
              {category.count}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}