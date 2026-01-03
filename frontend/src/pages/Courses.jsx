import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion } from 'framer-motion';
import { Search, Star, Clock, Users, BookOpen, TrendingUp, Code, Palette, Briefcase, Heart, Zap } from 'lucide-react';

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Courses', icon: BookOpen },
    { value: 'technology', label: 'Technology', icon: Code },
    { value: 'design', label: 'Design', icon: Palette },
    { value: 'business', label: 'Business', icon: Briefcase },
    { value: 'personal', label: 'Personal Development', icon: Heart },
  ];

  const courses = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp',
      instructor: 'Dr. Sarah Johnson',
      category: 'technology',
      price: '$99',
      rating: 4.8,
      students: 12500,
      duration: '40 hours',
      level: 'Beginner',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
      description: 'Master modern web development with HTML, CSS, JavaScript, React, and Node.js',
      tags: ['Web Dev', 'JavaScript', 'React'],
    },
    {
      id: 2,
      title: 'Data Science & Machine Learning',
      instructor: 'Prof. Michael Chen',
      category: 'technology',
      price: '$149',
      rating: 4.9,
      students: 8900,
      duration: '60 hours',
      level: 'Intermediate',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      description: 'Learn Python, data analysis, machine learning algorithms, and AI fundamentals',
      tags: ['Python', 'AI', 'ML'],
    },
    {
      id: 3,
      title: 'UI/UX Design Masterclass',
      instructor: 'Emma Williams',
      category: 'design',
      price: '$79',
      rating: 4.7,
      students: 6700,
      duration: '30 hours',
      level: 'Beginner',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
      description: 'Create stunning user interfaces and experiences with Figma and design principles',
      tags: ['UI/UX', 'Figma', 'Design'],
    },
    {
      id: 4,
      title: 'Digital Marketing Strategy',
      instructor: 'James Anderson',
      category: 'business',
      price: '$89',
      rating: 4.6,
      students: 9200,
      duration: '25 hours',
      level: 'Intermediate',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      description: 'Master SEO, social media marketing, content strategy, and digital advertising',
      tags: ['Marketing', 'SEO', 'Social Media'],
    },
    {
      id: 5,
      title: 'Financial Planning & Investment',
      instructor: 'Robert Taylor',
      category: 'business',
      price: '$119',
      rating: 4.8,
      students: 5400,
      duration: '35 hours',
      level: 'Beginner',
      image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=250&fit=crop',
      description: 'Learn personal finance, investment strategies, and wealth building fundamentals',
      tags: ['Finance', 'Investing', 'Money'],
    },
    {
      id: 6,
      title: 'Advanced Python Programming',
      instructor: 'Dr. Lisa Martinez',
      category: 'technology',
      price: '$129',
      rating: 4.9,
      students: 7800,
      duration: '50 hours',
      level: 'Advanced',
      image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
      description: 'Deep dive into advanced Python concepts, algorithms, and software architecture',
      tags: ['Python', 'Advanced', 'Programming'],
    },
    {
      id: 7,
      title: 'Graphic Design Fundamentals',
      instructor: 'Sophia Brown',
      category: 'design',
      price: '$69',
      rating: 4.5,
      students: 4500,
      duration: '20 hours',
      level: 'Beginner',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=250&fit=crop',
      description: 'Master Adobe Creative Suite, typography, color theory, and visual composition',
      tags: ['Design', 'Adobe', 'Creative'],
    },
    {
      id: 8,
      title: 'Public Speaking & Communication',
      instructor: 'David Wilson',
      category: 'personal',
      price: '$59',
      rating: 4.7,
      students: 11200,
      duration: '15 hours',
      level: 'Beginner',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=250&fit=crop',
      description: 'Build confidence, improve communication skills, and become an effective speaker',
      tags: ['Communication', 'Speaking', 'Skills'],
    },
    {
      id: 9,
      title: 'Mobile App Development',
      instructor: 'Jennifer Lee',
      category: 'technology',
      price: '$139',
      rating: 4.8,
      students: 6300,
      duration: '45 hours',
      level: 'Intermediate',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop',
      description: 'Create iOS and Android apps with React Native and Flutter',
      tags: ['Mobile', 'React Native', 'Flutter'],
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-muted to-background py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
              <Zap className="h-3 w-3 mr-1" />
              1,200+ Courses Available
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Explore Our{' '}
              <span className="text-gradient-hero">Course Library</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Discover courses taught by industry experts and start learning today
            </p>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search courses..."
                  className="pl-10 h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-[200px] h-12">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      <div className="flex items-center">
                        <cat.icon className="h-4 w-4 mr-2" />
                        {cat.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCourses.map((course) => (
              <motion.div key={course.id} variants={itemVariants}>
                <Card className="group h-full flex flex-col hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 right-3 bg-card/90 text-foreground backdrop-blur-sm">
                      {course.level}
                    </Badge>
                  </div>
                  <CardHeader className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {categories.find(c => c.value === course.category)?.label}
                      </Badge>
                      <div className="flex items-center space-x-1 text-sm">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="font-semibold text-foreground">{course.rating}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl line-clamp-2 group-hover:text-primary transition-colors">
                      {course.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {course.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {course.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between pt-4 border-t">
                    <span className="text-2xl font-bold text-primary">{course.price}</span>
                    <Button className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {filteredCourses.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <BookOpen className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No courses found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { label: 'Total Courses', value: '1,200+', icon: BookOpen },
              { label: 'Active Students', value: '50,000+', icon: Users },
              { label: 'Expert Instructors', value: '500+', icon: TrendingUp },
              { label: 'Avg. Rating', value: '4.7/5', icon: Star },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-3">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <p className="text-2xl md:text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;