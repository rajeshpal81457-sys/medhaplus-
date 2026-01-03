import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  Activity,
  Award,
  Settings,
  Home,
  User,
  LogOut,
  ArrowUp,
  ArrowDown,
  BarChart3,
  FileText,
  Tag,
  Shield
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock admin data
  const adminData = {
    name: 'Admin User',
    email: 'admin@medhaplus.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    role: 'Super Admin',
  };

  const stats = {
    totalStudents: 50234,
    totalTeachers: 523,
    totalCourses: 1248,
    totalRevenue: 2456000,
    monthlyGrowth: {
      students: 12.5,
      teachers: 8.3,
      courses: 15.2,
      revenue: 23.1,
    },
  };

  // Chart data
  const revenueData = [
    { month: 'Jul', revenue: 180000 },
    { month: 'Aug', revenue: 195000 },
    { month: 'Sep', revenue: 210000 },
    { month: 'Oct', revenue: 225000 },
    { month: 'Nov', revenue: 235000 },
    { month: 'Dec', revenue: 245000 },
    { month: 'Jan', revenue: 260000 },
  ];

  const courseEnrollmentData = [
    { category: 'Technology', enrollments: 25000 },
    { category: 'Business', enrollments: 12000 },
    { category: 'Design', enrollments: 8000 },
    { category: 'Personal Dev', enrollments: 5234 },
  ];

  const categoryDistribution = [
    { name: 'Technology', value: 45, color: 'hsl(var(--primary))' },
    { name: 'Business', value: 25, color: 'hsl(var(--secondary))' },
    { name: 'Design', value: 20, color: 'hsl(var(--accent))' },
    { name: 'Others', value: 10, color: 'hsl(var(--muted-foreground))' },
  ];

  const recentActivities = [
    { type: 'New User', description: 'John Doe registered as a student', time: '5 min ago', icon: Users },
    { type: 'New Course', description: 'Advanced Python Programming published', time: '15 min ago', icon: BookOpen },
    { type: 'Payment', description: 'Revenue increased by $2,500', time: '1 hour ago', icon: DollarSign },
    { type: 'Achievement', description: 'Platform reached 50,000 students', time: '2 hours ago', icon: Award },
  ];

  const topCourses = [
    { title: 'Complete Web Development', students: 2500, revenue: '$12,500', rating: 4.8 },
    { title: 'Data Science & ML', students: 1890, revenue: '$9,450', rating: 4.9 },
    { title: 'UI/UX Design Masterclass', students: 1650, revenue: '$8,250', rating: 4.7 },
    { title: 'Digital Marketing', students: 1420, revenue: '$7,100', rating: 4.6 },
  ];

  const topInstructors = [
    { name: 'Dr. Sarah Johnson', courses: 12, students: 8450, rating: 4.8, avatar: 'Sarah' },
    { name: 'Prof. Michael Chen', courses: 8, students: 6200, rating: 4.9, avatar: 'Michael' },
    { name: 'Emma Williams', courses: 6, students: 4500, rating: 4.7, avatar: 'Emma' },
    { name: 'James Anderson', courses: 10, students: 7800, rating: 4.6, avatar: 'James' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 border-r bg-card min-h-screen sticky top-16">
          <div className="p-6 space-y-6">
            {/* User Profile */}
            <div className="text-center pb-6 border-b">
              <Avatar className="w-20 h-20 mx-auto mb-3 ring-2 ring-accent/20">
                <AvatarImage src={adminData.avatar} />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <h3 className="font-semibold text-foreground">{adminData.name}</h3>
              <p className="text-sm text-muted-foreground">{adminData.email}</p>
              <Badge className="mt-2 bg-accent/10 text-accent border-accent/20">
                <Shield className="h-3 w-3 mr-1" />
                {adminData.role}
              </Badge>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {[
                { icon: Home, label: 'Overview', value: 'overview' },
                { icon: BarChart3, label: 'Analytics', value: 'analytics' },
                { icon: Users, label: 'Users', value: 'users' },
                { icon: BookOpen, label: 'Courses', value: 'courses' },
                { icon: DollarSign, label: 'Revenue', value: 'revenue' },
                { icon: Tag, label: 'Coupons', value: 'coupons' },
                { icon: Settings, label: 'Settings', value: 'settings' },
              ].map((item) => (
                <Button
                  key={item.value}
                  variant={activeTab === item.value ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setActiveTab(item.value)}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              ))}
              <Link to="/">
                <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </Link>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Admin Dashboard 🛡️
            </h1>
            <p className="text-muted-foreground">Monitor and manage the MEDHAPLUS platform</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Students
                  </CardTitle>
                  <Users className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stats.totalStudents.toLocaleString()}</div>
                  <p className="text-xs text-success flex items-center mt-1">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    +{stats.monthlyGrowth.students}% this month
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Instructors
                  </CardTitle>
                  <Award className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stats.totalTeachers}</div>
                  <p className="text-xs text-success flex items-center mt-1">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    +{stats.monthlyGrowth.teachers}% this month
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Courses
                  </CardTitle>
                  <BookOpen className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stats.totalCourses}</div>
                  <p className="text-xs text-success flex items-center mt-1">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    +{stats.monthlyGrowth.courses}% this month
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Revenue
                  </CardTitle>
                  <DollarSign className="h-4 w-4 text-success" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">${(stats.totalRevenue / 1000).toFixed(0)}K</div>
                  <p className="text-xs text-success flex items-center mt-1">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    +{stats.monthlyGrowth.revenue}% this month
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Main Content Area */}
          <div className="space-y-6">
            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-success" />
                    Revenue Trend
                  </CardTitle>
                  <CardDescription>Monthly revenue over the last 7 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Enrollment by Category */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                    Enrollments by Category
                  </CardTitle>
                  <CardDescription>Course category performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={courseEnrollmentData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="category" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                        }}
                      />
                      <Bar dataKey="enrollments" fill="hsl(var(--secondary))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Tables Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Courses */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Courses</CardTitle>
                  <CardDescription>Best courses by enrollment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topCourses.map((course, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm text-foreground">{course.title}</h4>
                          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                            <span>{course.students} students</span>
                            <span>•</span>
                            <span className="flex items-center">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              {course.rating}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-success">{course.revenue}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Instructors */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Instructors</CardTitle>
                  <CardDescription>Most impactful teachers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topInstructors.map((instructor, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${instructor.avatar}`} />
                            <AvatarFallback>{instructor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold text-sm text-foreground">{instructor.name}</h4>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{instructor.courses} courses</span>
                              <span>•</span>
                              <span>{instructor.students} students</span>
                            </div>
                          </div>
                        </div>
                        <Badge variant="secondary">{instructor.rating} ⭐</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-accent" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Latest platform events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-muted">
                        <activity.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-sm text-foreground">{activity.type}</p>
                            <p className="text-sm text-muted-foreground">{activity.description}</p>
                          </div>
                          <span className="text-xs text-muted-foreground">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;