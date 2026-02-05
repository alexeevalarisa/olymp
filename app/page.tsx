"use client"

import { useState } from "react"
import { Search, Sparkles, ArrowRight, Trophy, Palette, Target, Users, Menu, X, GraduationCap, FlaskConical, Rocket, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EventsCatalog } from "@/components/events-catalog"
import { EventQuiz } from "@/components/event-quiz"
import { HeroIllustration } from "@/components/hero-illustration"
import { events } from "@/lib/events-data"

const featuredData = {
  olympiads: [
    {
      title: "Всероссийская олимпиада школьников (ВсОШ)",
      desc: "Главное соревнование страны. Диплом дает БВИ (поступление без экзаменов) в любой вуз.",
      tags: ["БВИ", "Грант Мэра", "Все предметы"],
      url: "https://vsosh.online/",
    },
    {
      title: "Московская олимпиада школьников (МОШ)",
      desc: "Престижная олимпиада для москвичей. Дает льготы при поступлении и гранты.",
      tags: ["Льготы", "Москва", "5-11 классы"],
      url: "https://mos.olimpiada.ru/",
    },
  ],
  conferences: [
    {
      title: 'Конкурс "Большие вызовы" (Сириус)',
      desc: "Для тех, кто делает научные проекты. Путевка в Сириус.",
      tags: ["Проекты", "Сириус", "Наука"],
      url: "https://konkurs.sochisirius.ru/",
    },
    {
      title: 'Научно-практическая конференция "Инженеры будущего"',
      desc: "Инженерные проекты, робототехника, 3D-моделирование. Доп. баллы к ЕГЭ.",
      tags: ["Инженерия", "Доп. баллы", "Робототехника"],
      url: "https://mgpu.ru/",
    },
    {
      title: 'Конференция "Наука для жизни"',
      desc: "Проекты в области биологии, химии и медицины.",
      tags: ["Биология", "Химия", "Медицина"],
      url: "https://mgpu.ru/",
    },
  ],
  universities: [
    {
      title: '"Высшая проба" (ВШЭ)',
      desc: "Олимпиада Высшей школы экономики. Уровень 1. БВИ или 100 баллов.",
      tags: ["БВИ", "100 баллов", "Уровень 1"],
      url: "https://olymp.hse.ru/mmo/",
    },
    {
      title: 'Олимпиада "Ломоносов" (МГУ)',
      desc: "Традиционная олимпиада МГУ. Сложные задачи, высокий престиж.",
      tags: ["МГУ", "Престиж", "Уровень 1"],
      url: "https://olymp.msu.ru/",
    },
  ],
  development: [
    {
      title: "Курсы ЦПМ (Центр Педагогического Мастерства)",
      desc: "Подготовка к этапам ВсОШ от лучших тренеров сборной Москвы.",
      tags: ["Подготовка", "ВсОШ", "Тренеры"],
      url: "https://cpm.dogm.mos.ru/",
    },
    {
      title: "Сборные команды Москвы",
      desc: "Интенсивная подготовка для кандидатов в сборную.",
      tags: ["Сборная", "Интенсив", "Профи"],
      url: "https://cpm.dogm.mos.ru/",
    },
  ],
}

const stats = [
  { label: "Олимпиады", value: "10", icon: Trophy },
  { label: "Конференции", value: "5", icon: FlaskConical },
  { label: "Вузы", value: "3", icon: GraduationCap },
  { label: "Развитие", value: "2", icon: Rocket },
]

export default function HomePage() {
  const [showQuiz, setShowQuiz] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <a href="/" className="flex items-center gap-2 group">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">O</span>
            </div>
            <span className="font-bold text-xl text-foreground">OlympMoscow</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#quiz" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Тест
            </a>
            <a href="#catalog" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Каталог
            </a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              О проекте
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <a href="#catalog">
                <Search className="h-4 w-4 mr-2" />
                Поиск
              </a>
            </Button>
            <Button size="sm" asChild>
              <a href="#quiz">
                <Sparkles className="h-4 w-4 mr-2" />
                Пройти тест
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/40 bg-background p-4 space-y-4">
            <a
              href="#quiz"
              className="block text-sm font-medium text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Тест
            </a>
            <a
              href="#catalog"
              className="block text-sm font-medium text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Каталог
            </a>
            <a
              href="#about"
              className="block text-sm font-medium text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              О проекте
            </a>
            <Button className="w-full" size="sm" asChild>
              <a href="#quiz" onClick={() => setMobileMenuOpen(false)}>
                <Sparkles className="h-4 w-4 mr-2" />
                Пройти тест
              </a>
            </Button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-accent/5" />
        <div className="container relative py-12 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left space-y-6 order-2 lg:order-1">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance text-foreground">
                Твой путь к успеху{" "}
                <span className="text-primary">начинается здесь</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Все олимпиады, конкурсы и научные конференции Москвы в одном месте.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 pt-2">
                <Button size="lg" className="text-base px-8 h-12" asChild>
                  <a href="#quiz">
                    <Sparkles className="h-5 w-5 mr-2" />
                    Подобрать олимпиаду (Тест)
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="text-base px-8 h-12 bg-transparent" asChild>
                  <a href="#catalog">
                    Каталог событий
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Illustration */}
            <div className="order-1 lg:order-2">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>



      {/* Quiz Section */}
      <section id="quiz" className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Какое мероприятие тебе подходит?
              </h2>
              <p className="text-muted-foreground">
                Ответь на 15 вопросов и узнай, какие олимпиады, конкурсы или фестивали подходят именно тебе
              </p>
            </div>

            {!showQuiz ? (
              <Card className="border-2 border-dashed border-primary/30 bg-primary/5">
                <CardContent className="py-12 text-center space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">
                      Готов узнать свое идеальное мероприятие?
                    </h3>
                    <p className="text-muted-foreground">
                      Тест займет около 3 минут. Отвечай честно!
                    </p>
                  </div>
                  <Button size="lg" onClick={() => setShowQuiz(true)}>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Начать тест
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-border/50">
                <CardContent className="py-8">
                  <EventQuiz />
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Featured Events with Tabs */}
      <section className="py-16 bg-muted/30 border-y border-border/40">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Топовые возможности
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Лучшие олимпиады, конференции и программы для тех, кто хочет большего
            </p>
          </div>

          <Tabs defaultValue="olympiads" className="w-full">
            <TabsList className="w-full max-w-2xl mx-auto grid grid-cols-4 mb-8">
              <TabsTrigger value="olympiads" className="gap-1.5">
                <Trophy className="h-4 w-4 hidden sm:block" />
                Олимпиады
              </TabsTrigger>
              <TabsTrigger value="conferences" className="gap-1.5">
                <FlaskConical className="h-4 w-4 hidden sm:block" />
                Конференции
              </TabsTrigger>
              <TabsTrigger value="universities" className="gap-1.5">
                <GraduationCap className="h-4 w-4 hidden sm:block" />
                Вузы
              </TabsTrigger>
              <TabsTrigger value="development" className="gap-1.5">
                <Rocket className="h-4 w-4 hidden sm:block" />
                Развитие
              </TabsTrigger>
            </TabsList>

            {Object.entries(featuredData).map(([key, items]) => (
              <TabsContent key={key} value={key} className="mt-0">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <Card key={item.title} className="group hover:border-primary/30 hover:shadow-lg transition-all">
                      <CardContent className="pt-6 space-y-4">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {item.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <Button size="sm" className="w-full" asChild>
                          <a href={item.url} target="_blank" rel="noopener noreferrer">
                            Перейти на сайт
                            <ExternalLink className="h-3.5 w-3.5 ml-2" />
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild className="bg-transparent">
              <a href="#catalog">
                Смотреть все мероприятия
                <ArrowRight className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Каталог мероприятий
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Найди подходящее мероприятие с помощью поиска и фильтров
            </p>
          </div>
          <EventsCatalog />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-muted/30 border-t border-border/40">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              О проекте
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              OlympMoscow — это удобный каталог городских мероприятий системы Департамента образования и науки города Москвы. Здесь собраны олимпиады, конкурсы, фестивали, чемпионаты и научные конференции для школьников 5-11 классов.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background">
        <div className="container py-6">
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">O</span>
              </div>
              <span className="font-semibold text-foreground">OlympMoscow</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
