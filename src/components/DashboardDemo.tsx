import React, { useState, useEffect } from "react";
import { Dashboard } from "@/pages/Dashboard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, RotateCcw, Settings } from "lucide-react";

export function DashboardDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [demoTime, setDemoTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setDemoTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetDemo = () => {
    setDemoTime(0);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Demo Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900">ExamGenie AI Dashboard</h1>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Demo Mode
              </Badge>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
                <span className="text-sm font-medium text-gray-600">Demo Timer:</span>
                <span className="font-mono text-lg font-bold text-gray-900">
                  {formatTime(demoTime)}
                </span>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-2"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pause' : 'Play'}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={resetDemo}
                className="flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <Settings className="w-4 h-4" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Info Card */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Card className="mb-6 border-blue-200 bg-blue-50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="text-2xl">🎯</div>
              <div>
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  Dashboard Demo Features
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
                  <div>
                    <h4 className="font-medium mb-1">✨ New Features:</h4>
                    <ul className="space-y-1">
                      <li>• Tabbed interface (Overview, Performance, Activity)</li>
                      <li>• Interactive progress bars with custom colors</li>
                      <li>• Animated stat cards with trend indicators</li>
                      <li>• Hover effects and smooth transitions</li>
                      <li>• Responsive design for all devices</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">🔧 Technical Improvements:</h4>
                    <ul className="space-y-1">
                      <li>• Fixed all TypeScript errors</li>
                      <li>• Proper component architecture</li>
                      <li>• Modern UI with gradients and shadows</li>
                      <li>• Accessibility improvements</li>
                      <li>• Performance optimizations</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard */}
      <Dashboard />
    </div>
  );
}
