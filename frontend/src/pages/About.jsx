import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, Award, TrendingUp, BookOpen, Sparkles } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every course, ensuring the highest quality education for our students.',
    },
    {
      icon: Heart,
      title: 'Student-Centric',
      description: 'Our students are at the heart of everything we do. Their success is our success.',
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'We leverage cutting-edge technology and AI to create unique learning experiences.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We foster a supportive learning community where everyone can grow together.',
    },
  ];

  const whyChoose = [
    {
      icon: BookOpen,
      title: 'Comprehensive Curriculum',
      description: 'Our courses are designed by industry experts and cover the latest trends and technologies.',
    },
    {
      icon: Award,
      title: 'Recognized Certifications',
      description: 'Earn certificates that are valued by employers and boost your career prospects.',
    },
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from professionals with real-world experience and proven teaching skills.',
    },
    {
      icon: TrendingUp,
      title: 'Proven Success',
      description: 'Our students consistently achieve their learning goals and advance their careers.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-muted to-background py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
              About MEDHAPLUS
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Empowering Learners,{' '}
              <span className="text-gradient-hero">Transforming Futures</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              MEDHAPLUS is more than just an online learning platform. We're a community dedicated to making quality education accessible to everyone, everywhere.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20 hover:shadow-elegant transition-all">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                    <Target className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed text-foreground">
                    To democratize education by providing accessible, affordable, and high-quality learning experiences that empower individuals to achieve their full potential and succeed in their chosen careers.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full bg-gradient-to-br from-secondary/5 to-accent/5 border-secondary/20 hover:shadow-elegant transition-all">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-4">
                    <Eye className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed text-foreground">
                    To become the world's leading EdTech platform, recognized for innovation in AI-powered learning, exceptional course quality, and creating a global community of lifelong learners and successful professionals.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/20">
              Core Values
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              What We Stand For
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our values guide every decision we make and shape the experience we create for our community
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value, index) => (
              <motion.div key={value.title} variants={itemVariants}>
                <Card className="h-full text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
              Why Choose Us
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Why{' '}
              <span className="text-gradient-primary">MEDHAPLUS</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover what sets us apart from other learning platforms
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {whyChoose.map((item, index) => (
              <motion.div key={item.title} variants={itemVariants}>
                <Card className="h-full hover:shadow-elegant transition-all group">
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <item.icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">{item.title}</CardTitle>
                        <CardDescription className="text-base leading-relaxed">
                          {item.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="bg-card">
              <CardHeader>
                <Badge className="w-fit mb-4 bg-primary/10 text-primary border-primary/20">
                  Our Story
                </Badge>
                <CardTitle className="text-3xl">How MEDHAPLUS Began</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-base text-muted-foreground leading-relaxed">
                  MEDHAPLUS was founded in 2020 with a simple yet powerful vision: to make quality education accessible to everyone, regardless of their location or background. Our founders, a team of educators and technologists, recognized the transformative potential of online learning combined with artificial intelligence.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Starting with just 10 courses and a handful of instructors, we've grown into a thriving community of over 50,000 students and 500+ expert teachers. Our platform now offers more than 1,200 courses across various disciplines, from technology and business to creative arts and personal development.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  What sets us apart is our commitment to innovation. We were among the first EdTech platforms to integrate AI-powered quizzes that adapt to individual learning styles, providing personalized feedback and recommendations. Our live classes feature real-time interaction, while our extensive library of recorded sessions ensures that learning happens on your schedule.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Today, MEDHAPLUS continues to evolve, always keeping our students' success at the forefront. We're proud to have helped thousands of learners achieve their career goals, earn professional certifications, and unlock new opportunities. But we're just getting started — the future of learning is here, and we're excited to shape it together with you.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;