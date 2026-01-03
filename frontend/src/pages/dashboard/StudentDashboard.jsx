import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Award,
  TrendingUp,
  Clock,
  Play,
  CheckCircle,
  BarChart3,
  FileText,
  Home,
  User,
  Settings,
  LogOut,
  ChevronRight,
  Star,
  Target,
  Trophy
} from 'lucide-react';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock student data
  const studentData = {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    joinDate: 'January 2024',
    totalCourses: 8,
    completedCourses: 3,
    inProgress: 5,
    certificates: 3,
    totalLearningHours: 124,
  };

  const enrolledCourses = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp',
      instructor: 'Dr. Sarah Johnson',
      progress: 65,
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=200&h=120&fit=crop',
      lastAccessed: '2 hours ago',
      nextLesson: 'React Hooks Deep Dive',
      totalLessons: 45,
      completedLessons: 29,
    },
    {
      id: 2,
      title: 'UI/UX Design Masterclass',
      instructor: 'Emma Williams',
      progress: 40,
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&h=120&fit=crop',
      lastAccessed: '1 day ago',
      nextLesson: 'Figma Advanced Techniques',
      totalLessons: 30,
      completedLessons: 12,
    },
    {
      id: 3,
      title: 'Data Science & Machine Learning',
      instructor: 'Prof. Michael Chen',
      progress: 85,
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=120&fit=crop',
      lastAccessed: '3 days ago',
      nextLesson: 'Neural Networks Project',
      totalLessons: 60,
      completedLessons: 51,
    },
  ];

  const recentQuizzes = [
    { course: 'Web Development', score: 92, date: 'Today', status: 'Excellent' },
    { course: 'UI/UX Design', score: 78, date: 'Yesterday', status: 'Good' },
    { course: 'Data Science', score: 95, date: '3 days ago', status: 'Excellent' },
  ];

  const certificates = [
    { title: 'Python Programming Fundamentals', issueDate: 'Dec 2023', id: 'CERT-001' },
    { title: 'Digital Marketing Strategy', issueDate: 'Nov 2023', id: 'CERT-002' },
    { title: 'Financial Planning Basics', issueDate: 'Oct 2023', id: 'CERT-003' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 border-r bg-card min-h-screen sticky top-16">
          <div className="p-6 space-y-6">
            {/* User Profile */}
            <div className="text-center pb-6 border-b">
              <Avatar className="w-20 h-20 mx-auto mb-3 ring-2 ring-primary/20">
                <AvatarImage src={studentData.avatar} />
                <AvatarFallback>AJ</AvatarFallback>
              </Avatar>
              <h3 className="font-semibold text-foreground">{studentData.name}</h3>
              <p className="text-sm text-muted-foreground">{studentData.email}</p>
              <Badge className="mt-2 bg-primary/10 text-primary border-primary/20">
                Student
              </Badge>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {[
                { icon: Home, label: 'Overview', value: 'overview' },
                { icon: BookOpen, label: 'My Courses', value: 'courses' },
                { icon: Award, label: 'Certificates', value: 'certificates' },
                { icon: BarChart3, label: 'Progress', value: 'progress' },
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
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, {studentData.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-muted-foreground">Track your progress and continue learning</p>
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
                    Enrolled Courses
                  </CardTitle>
                  <BookOpen className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{studentData.totalCourses}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {studentData.inProgress} in progress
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
                    Completed
                  </CardTitle>
                  <CheckCircle className="h-4 w-4 text-success" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{studentData.completedCourses}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {Math.round((studentData.completedCourses / studentData.totalCourses) * 100)}% completion rate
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
                    Certificates
                  </CardTitle>
                  <Award className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{studentData.certificates}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Earned certifications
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
                    Learning Hours
                  </CardTitle>
                  <Clock className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{studentData.totalLearningHours}h</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Total time invested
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
              {/* Continue Learning */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Play className="h-5 w-5 mr-2 text-primary" />
                    Continue Learning
                  </CardTitle>
                  <CardDescription>Pick up where you left off</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {enrolledCourses.map((course) => (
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
                            <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {course.progress}%
                          </Badge>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            {course.completedLessons}/{course.totalLessons} lessons completed
                          </span>
                          <Button size="sm" className="bg-primary text-primary-foreground">
                            Continue
                            <ChevronRight className="h-4 w-4 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Quiz Results */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2 text-secondary" />
                    Recent Quiz Results
                  </CardTitle>
                  <CardDescription>Your latest assessment scores</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentQuizzes.map((quiz, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                        <div>
                          <h4 className="font-semibold text-foreground">{quiz.course}</h4>
                          <p className="text-sm text-muted-foreground">{quiz.date}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{quiz.score}%</div>
                          <Badge
                            variant={quiz.score >= 90 ? 'default' : 'secondary'}
                            className="mt-1"
                          >
                            {quiz.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="certificates" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="h-5 w-5 mr-2 text-accent" />
                    My Certificates
                  </CardTitle>
                  <CardDescription>Your earned certifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certificates.map((cert, index) => (
                      <Card key={index} className="border-2 border-accent/20 bg-gradient-to-br from-accent/5 to-transparent">
                        <CardHeader>
                          <div className="flex items-center justify-between mb-2">
                            <Award className="h-8 w-8 text-accent" />
                            <Badge variant="outline" className="text-xs">{cert.id}</Badge>
                          </div>
                          <CardTitle className="text-lg">{cert.title}</CardTitle>
                          <CardDescription>Issued: {cert.issueDate}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Button variant="outline" className="w-full">
                            <FileText className="h-4 w-4 mr-2" />
                            Download Certificate
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;