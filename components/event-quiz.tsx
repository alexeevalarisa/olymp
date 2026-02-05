"use client"

import { useState } from "react"
import { ArrowRight, ArrowLeft, Sparkles, RotateCcw, Trophy, Lightbulb, Users, Palette, FlaskConical, Target, BookOpen, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { events, categoryNames, type EventCategory } from "@/lib/events-data"

interface Question {
  id: number
  question: string
  options: {
    text: string
    scores: Partial<Record<EventCategory, number>>
  }[]
}

const questions: Question[] = [
  {
    id: 1,
    question: "Как ты предпочитаешь работать?",
    options: [
      { text: "В одиночку, сосредоточенно", scores: { olympiads: 3, conferences: 2 } },
      { text: "В команде с друзьями", scores: { championships: 3, projects: 2, festivals: 1 } },
      { text: "Иногда один, иногда в группе", scores: { competitions: 2, other: 2 } },
      { text: "Предпочитаю наставника рядом", scores: { projects: 2, conferences: 2 } },
    ],
  },
  {
    id: 2,
    question: "Какой предмет тебе ближе всего?",
    options: [
      { text: "Математика, физика, информатика", scores: { olympiads: 3, championships: 2 } },
      { text: "Русский язык, литература, история", scores: { olympiads: 2, competitions: 2, conferences: 1 } },
      { text: "Биология, химия, экология", scores: { olympiads: 2, conferences: 3, projects: 2 } },
      { text: "Искусство, музыка, творчество", scores: { festivals: 3, competitions: 2 } },
    ],
  },
  {
    id: 3,
    question: "Что тебя больше мотивирует?",
    options: [
      { text: "Победа и призовые места", scores: { olympiads: 3, championships: 3 } },
      { text: "Узнать что-то новое", scores: { conferences: 3, projects: 2 } },
      { text: "Показать свой талант", scores: { festivals: 3, competitions: 2 } },
      { text: "Получить полезный опыт", scores: { projects: 3, other: 2 } },
    ],
  },
  {
    id: 4,
    question: "Как ты относишься к публичным выступлениям?",
    options: [
      { text: "Обожаю быть в центре внимания", scores: { festivals: 3, competitions: 2 } },
      { text: "Могу выступить, если подготовлюсь", scores: { conferences: 3, projects: 2 } },
      { text: "Предпочитаю письменные работы", scores: { olympiads: 3, competitions: 1 } },
      { text: "Лучше работаю за кулисами", scores: { projects: 2, championships: 2 } },
    ],
  },
  {
    id: 5,
    question: "Какой формат соревнований тебе интереснее?",
    options: [
      { text: "Решать сложные задачи на время", scores: { olympiads: 3, championships: 2 } },
      { text: "Создавать проекты и защищать их", scores: { projects: 3, conferences: 2 } },
      { text: "Творческие конкурсы и выступления", scores: { festivals: 3, competitions: 2 } },
      { text: "Командные интеллектуальные игры", scores: { championships: 3, other: 2 } },
    ],
  },
  {
    id: 6,
    question: "Сколько времени ты готов уделять подготовке?",
    options: [
      { text: "Много, я готов к серьезной работе", scores: { olympiads: 3, championships: 2, projects: 2 } },
      { text: "Умеренно, пару часов в неделю", scores: { competitions: 2, festivals: 2 } },
      { text: "По настроению, без жесткого графика", scores: { festivals: 2, other: 2 } },
      { text: "Интенсивно, но недолго", scores: { championships: 2, conferences: 2 } },
    ],
  },
  {
    id: 7,
    question: "Что для тебя важнее в мероприятии?",
    options: [
      { text: "Престиж и признание", scores: { olympiads: 3, championships: 2 } },
      { text: "Новые знакомства и общение", scores: { festivals: 3, projects: 2, other: 2 } },
      { text: "Практические навыки", scores: { projects: 3, championships: 2 } },
      { text: "Самовыражение и творчество", scores: { festivals: 3, competitions: 3 } },
    ],
  },
  {
    id: 8,
    question: "Как ты относишься к научным исследованиям?",
    options: [
      { text: "Это мое! Люблю исследовать", scores: { conferences: 3, projects: 3 } },
      { text: "Интересно, но не приоритет", scores: { olympiads: 2, projects: 1 } },
      { text: "Предпочитаю практику теории", scores: { championships: 2, competitions: 2 } },
      { text: "Не мое, предпочитаю творчество", scores: { festivals: 3, competitions: 2 } },
    ],
  },
  {
    id: 9,
    question: "Какой результат был бы для тебя идеальным?",
    options: [
      { text: "Диплом победителя/призера", scores: { olympiads: 3, championships: 2 } },
      { text: "Публикация моей работы", scores: { conferences: 3, projects: 2 } },
      { text: "Выступление перед публикой", scores: { festivals: 3, competitions: 2 } },
      { text: "Реальный проект в портфолио", scores: { projects: 3, other: 2 } },
    ],
  },
  {
    id: 10,
    question: "Твое отношение к строгим правилам и регламенту?",
    options: [
      { text: "Нормально, дисциплина важна", scores: { olympiads: 3, championships: 2 } },
      { text: "Предпочитаю гибкость", scores: { projects: 2, festivals: 2 } },
      { text: "Главное - интересная задача", scores: { competitions: 2, conferences: 2 } },
      { text: "Чем свободнее, тем лучше", scores: { festivals: 3, other: 2 } },
    ],
  },
  {
    id: 11,
    question: "Какая атмосфера тебе ближе?",
    options: [
      { text: "Серьезная, академическая", scores: { olympiads: 3, conferences: 3 } },
      { text: "Дружеская, командная", scores: { championships: 3, projects: 2 } },
      { text: "Творческая, вдохновляющая", scores: { festivals: 3, competitions: 2 } },
      { text: "Динамичная, соревновательная", scores: { championships: 3, olympiads: 2 } },
    ],
  },
  {
    id: 12,
    question: "Как ты справляешься со стрессом?",
    options: [
      { text: "Стресс меня мотивирует", scores: { olympiads: 3, championships: 3 } },
      { text: "Предпочитаю спокойный темп", scores: { projects: 3, conferences: 2 } },
      { text: "Творчество помогает расслабиться", scores: { festivals: 3, competitions: 2 } },
      { text: "Зависит от ситуации", scores: { other: 2, competitions: 2 } },
    ],
  },
  {
    id: 13,
    question: "Что тебе интереснее - глубина или широта знаний?",
    options: [
      { text: "Глубоко изучить одну тему", scores: { olympiads: 3, conferences: 3 } },
      { text: "Знать понемногу обо всем", scores: { championships: 2, other: 2, festivals: 1 } },
      { text: "Практические навыки важнее", scores: { projects: 3, championships: 2 } },
      { text: "Творческий подход ко всему", scores: { festivals: 3, competitions: 2 } },
    ],
  },
  {
    id: 14,
    question: "Как ты относишься к технологиям?",
    options: [
      { text: "Программирование - это круто", scores: { olympiads: 2, championships: 3, projects: 2 } },
      { text: "Использую как инструмент", scores: { conferences: 2, projects: 2 } },
      { text: "Предпочитаю живое общение", scores: { festivals: 2, competitions: 2 } },
      { text: "Интересуюсь робототехникой", scores: { championships: 3, projects: 3 } },
    ],
  },
  {
    id: 15,
    question: "Какое утверждение лучше описывает тебя?",
    options: [
      { text: "Я люблю сложные интеллектуальные задачи", scores: { olympiads: 3, championships: 2 } },
      { text: "Я хочу изменить мир своими идеями", scores: { conferences: 3, projects: 3 } },
      { text: "Я выражаю себя через творчество", scores: { festivals: 3, competitions: 3 } },
      { text: "Я командный игрок", scores: { championships: 3, projects: 2 } },
    ],
  },
]

const categoryIcons: Record<EventCategory, typeof Trophy> = {
  olympiads: Trophy,
  championships: Target,
  festivals: Palette,
  competitions: Zap,
  projects: Lightbulb,
  conferences: FlaskConical,
  other: BookOpen,
}

const categoryDescriptionsShort: Record<EventCategory, string> = {
  olympiads: "Олимпиады для тебя! Ты любишь сложные задачи и глубокое погружение в предмет.",
  championships: "Чемпионаты - твоя стихия! Командная работа и соревновательный дух - это про тебя.",
  festivals: "Фестивали созданы для тебя! Творчество и самовыражение - твои сильные стороны.",
  competitions: "Конкурсы подходят тебе! Ты умеешь показать себя с лучшей стороны.",
  projects: "Проекты - твой путь! Ты любишь создавать что-то новое и полезное.",
  conferences: "Конференции для тебя! Исследования и наука - твоя страсть.",
  other: "Разнообразные мероприятия подходят тебе! Ты открыт новому опыту.",
}

export function EventQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [scores, setScores] = useState<Record<EventCategory, number>>({
    olympiads: 0,
    championships: 0,
    festivals: 0,
    competitions: 0,
    projects: 0,
    conferences: 0,
    other: 0,
  })
  const [isComplete, setIsComplete] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const handleAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex)
  }

  const handleNext = () => {
    if (selectedAnswer === null) return

    const option = questions[currentQuestion].options[selectedAnswer]
    const newScores = { ...scores }
    
    for (const [category, score] of Object.entries(option.scores)) {
      newScores[category as EventCategory] += score
    }
    
    setScores(newScores)
    setSelectedAnswer(null)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setIsComplete(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedAnswer(null)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setScores({
      olympiads: 0,
      championships: 0,
      festivals: 0,
      competitions: 0,
      projects: 0,
      conferences: 0,
      other: 0,
    })
    setIsComplete(false)
    setSelectedAnswer(null)
  }

  const getTopCategories = () => {
    const sorted = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3) as [EventCategory, number][]
    return sorted
  }

  const getRecommendedEvents = (category: EventCategory) => {
    return events
      .filter((event) => event.category === category)
      .slice(0, 3)
  }

  if (isComplete) {
    const topCategories = getTopCategories()
    const topCategory = topCategories[0][0]
    const Icon = categoryIcons[topCategory]

    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 text-primary">
            <Icon className="h-10 w-10" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-foreground">
            Твой результат готов!
          </h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            {categoryDescriptionsShort[topCategory]}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {topCategories.map(([category, score], index) => {
            const CategoryIcon = categoryIcons[category]
            const maxScore = Math.max(...Object.values(scores))
            const percentage = maxScore > 0 ? (score / maxScore) * 100 : 0
            
            return (
              <Card
                key={category}
                className={`relative overflow-hidden ${
                  index === 0
                    ? "border-primary bg-primary/5 md:col-span-3 lg:col-span-1"
                    : "bg-card"
                }`}
              >
                {index === 0 && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-primary text-primary-foreground">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Лучший матч
                    </Badge>
                  </div>
                )}
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${index === 0 ? "bg-primary/20" : "bg-muted"}`}>
                      <CategoryIcon className={`h-5 w-5 ${index === 0 ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{categoryNames[category]}</h4>
                      <p className="text-sm text-muted-foreground">
                        {events.filter((e) => e.category === category).length} мероприятий
                      </p>
                    </div>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold text-foreground">
            Рекомендуемые мероприятия для тебя
          </h4>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {getRecommendedEvents(topCategory).map((event) => (
              <Card key={event.id} className="bg-card hover:border-primary/30 transition-colors">
                <CardContent className="pt-4 space-y-2">
                  <h5 className="font-medium text-foreground line-clamp-2">{event.title}</h5>
                  <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {event.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <Button onClick={resetQuiz} variant="outline" className="bg-transparent">
            <RotateCcw className="h-4 w-4 mr-2" />
            Пройти еще раз
          </Button>
          <Button asChild>
            <a href="#catalog">
              Смотреть все мероприятия
              <ArrowRight className="h-4 w-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    )
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Вопрос {currentQuestion + 1} из {questions.length}
          </span>
          <span className="text-muted-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="space-y-6">
        <h3 className="text-xl md:text-2xl font-semibold text-foreground text-center">
          {questions[currentQuestion].question}
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              className={`p-4 rounded-xl border-2 text-left transition-all hover:border-primary/50 ${
                selectedAnswer === index
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:bg-muted/50"
              }`}
            >
              <span className="text-foreground">{option.text}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Назад
        </Button>
        <Button onClick={handleNext} disabled={selectedAnswer === null}>
          {currentQuestion === questions.length - 1 ? "Завершить" : "Далее"}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
