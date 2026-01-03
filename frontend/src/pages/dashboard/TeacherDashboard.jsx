import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Video,
  Users,
  DollarSign,
  TrendingUp,
  Calendar,
  FileText,
  Upload,
  Home,
  User,
  Settings,
  LogOut,
  Plus,
  Edit,
  Eye,
  Clock,
  Star
} from 'lucide-react';

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock teacher data
  const teacherData = {
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@medhaplus.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    joinDate: 'August 2023',
    totalCourses: 12,
    totalStudents: 8450,
    totalEarnings: 45600,
    avgRating: 4.8,
    totalReviews: 1240,
  };

  const courses = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp',
      students: 2500,
      revenue: 12500,
      rating: 4.8,
      status: 'Active',
      lastUpdated: '2 days ago',
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=200&h=120&fit=crop',
    },
    {
      id: 2,
      title: 'Advanced JavaScript Patterns',
      students: 1800,
      revenue: 9000,
      rating: 4.9,
      status: 'Active',
      lastUpdated: '1 week ago',
      thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=200&h=120&fit=crop',
    },
    {
      id: 3,
      title: 'React & Redux Masterclass',
      students: 3200,
      revenue: 16000,
      rating: 4.7,
      status: 'Active',
      lastUpdated: '3 days ago',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200&h=120&fit=crop',
    },
  ];

  const upcomingLiveClasses = [
    {
      id: 1,
      title: 'React Hooks Deep Dive',
      course: 'Complete Web Development',
      date: 'Today',
      time: '6:00 PM',
      duration: '2 hours',
      registeredStudents: 145,
    },
    {
      id: 2,
      title: 'State Management Best Practices',
      course: 'React & Redux Masterclass',
      date: 'Tomorrow',
      time: '5:00 PM',
      duration: '1.5 hours',
      registeredStudents: 98,
    },
    {
      id: 3,
      title: 'Async JavaScript Workshop',
      course: 'Advanced JavaScript Patterns',
      date: 'Jan 28',
      time: '7:00 PM',
      duration: '2 hours',
      registeredStudents: 67,
    },
  ];

  const recentUploads = [
    { title: 'Module 5: API Integration', type: 'Video', course: 'Web Development', uploadedAt: '2 hours ago' },
    { title: 'Redux Toolkit Guide', type: 'PDF', course: 'React Masterclass', uploadedAt: '1 day ago' },
    { title: 'Assignment: Build Todo App', type: 'Document', course: 'Web Development', uploadedAt: '3 days ago' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 border-r bg-card min-h-screen sticky top-16">
          <div className="p-6 space-y-6">
            {/* User Profile */}
            <div className="text-center pb-6 border-b">
              <Avatar className="w-20 h-20 mx-auto mb-3 ring-2 ring-secondary/20">
                <AvatarImage src={teacherData.avatar} />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <h3 className="font-semibold text-foreground">{teacherData.name}</h3>
              <p className="text-sm text-muted-foreground">{teacherData.email}</p>
              <Badge className="mt-2 bg-secondary/10 text-secondary border-secondary/20">
                Instructor
              </Badge>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {[
                { icon: Home, label: 'Overview', value: 'overview' },
                { icon: BookOpen, label: 'My Courses', value: 'courses' },
                { icon: Video, label: 'Live Classes', value: 'live' },
                { icon: FileText, label: 'Content', value: 'content' },
                { icon: DollarSign, label: 'Earnings', value: 'earnings' },
                { icon: User, label: 'Profile', value: 'profile' },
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
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Welcome, {teacherData.name.split(' ')[1]}! 🎓
              </h1>
              <p className="text-muted-foreground">Manage your courses and connect with students</p>
            </div>
            <Button className="bg-gradient-to-r from-secondary to-accent text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Create New Course
            </Button>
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
                    Total Courses
                  </CardTitle>
                  <BookOpen className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{teacherData.totalCourses}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Active courses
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
                    Total Students
                  </CardTitle>
                  <Users className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{teacherData.totalStudents.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Enrolled students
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
                    Total Earnings
                  </CardTitle>
                  <DollarSign className="h-4 w-4 text-success" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">${teacherData.totalEarnings.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    <TrendingUp className="h-3 w-3 inline mr-1" />
                    +12% from last month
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
                    Avg. Rating
                  </CardTitle>
                  <Star className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{teacherData.avgRating}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    From {teacherData.totalReviews} reviews
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Main Content Area */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="hidden">
              <TabsTrigger value="overview">Overview</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* My Courses */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          <BookOpen className="h-5 w-5 mr-2 text-primary" />
                          My Courses
                        </CardTitle>
                        <CardDescription>Manage and monitor your courses</CardDescription>
                      </div>
                      <Button variant="outline" size="sm">
                        View All
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {courses.map((course) => (
                      <div
                        key={course.id}
                        className="flex flex-col md:flex-row gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                      >
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full md:w-32 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-foreground">{course.title}</h4>
                              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                <span className="flex items-center">
                                  <Users className="h-3 w-3 mr-1" />
                                  {course.students.toLocaleString()} students
                                </span>
                                <span className="flex items-center">
                                  <Star className="h-3 w-3 mr-1 fill-accent text-accent" />
                                  {course.rating}
                                </span>
                              </div>
                            </div>
                            <Badge
                              variant={course.status === 'Active' ? 'default' : 'secondary'}
                              className="text-xs"
                            >
                              {course.status}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              Last updated: {course.lastUpdated}
                            </span>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Upcoming Live Classes */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Video className="h-5 w-5 mr-2 text-secondary" />
                      Upcoming Live Classes
                    </CardTitle>
                    <CardDescription>Your scheduled sessions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {upcomingLiveClasses.map((liveClass) => (
                      <div key={liveClass.id} className="p-4 rounded-lg border space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-foreground text-sm">{liveClass.title}</h4>
                            <p className="text-xs text-muted-foreground">{liveClass.course}</p>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {liveClass.date}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {liveClass.time} • {liveClass.duration}
                          </span>
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {liveClass.registeredStudents} registered
                          </span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Recent Uploads */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          <Upload className="h-5 w-5 mr-2 text-accent" />
                          Recent Uploads
                        </CardTitle>
                        <CardDescription>Your latest content</CardDescription>
                      </div>
                      <Button size="sm" variant="outline">
                        <Plus className="h-3 w-3 mr-1" />
                        Upload
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recentUploads.map((upload, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded bg-muted">
                            <FileText className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium text-sm text-foreground">{upload.title}</h4>
                            <p className="text-xs text-muted-foreground">
                              {upload.type} • {upload.course}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">{upload.uploadedAt}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default TeacherDashboard;