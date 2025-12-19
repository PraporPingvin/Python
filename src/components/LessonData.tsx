// components/LessonData.ts
import type { Lesson } from '../types';

export const initialLessons: Lesson[] = [
  {
    id: 1,
    title: 'Введение в Python',
    description: 'Python — это высокоуровневый язык программирования, который широко используется в различных областях, от веб-разработки до анализа данных.',
    content: `# Первая программа
print("Привет, мир!")

# Переменные
name = "Анна"
age = 25
print(f"Меня зовут {name}, мне {age} лет")

# Основные типы данных
number = 42          # целое число
pi = 3.14           # дробное число
text = "Python"     # строка
is_active = True    # булево значение
list_data = [1, 2, 3]  # список
tuple_data = (1, 2, 3) # кортеж
dict_data = {"key": "value"} # словарь

# Ввод данных
user_input = input("Введите ваше имя: ")
print(f"Привет, {user_input}!")`,
    completed: true,
    questions: [
      {
        id: 1,
        question: 'Как вывести текст "Hello, World!" в Python?',
        options: [
          'echo("Hello, World!")',
          'print("Hello, World!")',
          'console.log("Hello, World!")',
          'printf("Hello, World!")'
        ],
        correctAnswer: 1,
        explanation: 'В Python для вывода текста используется функция print().'
      },
      {
        id: 2,
        question: 'Какой символ используется для однострочных комментариев в Python?',
        options: ['//', '#', '/*', '--'],
        correctAnswer: 1,
        explanation: 'В Python однострочные комментарии начинаются с символа #.'
      }
    ]
  },
  {
    id: 2,
    title: 'Типы данных и операции',
    description: 'Изучите основные типы данных в Python и операции, которые можно с ними выполнять.',
    content: `# Числа и арифметические операции
x = 10
y = 3.14
sum_result = x + y
diff = x - y
product = x * y
division = x / y
power = x ** 2  # возведение в квадрат
remainder = x % 3  # остаток от деления

# Строки
text = "Python Programming"
uppercase = text.upper()
lowercase = text.lower()
length = len(text)
substring = text[0:6]  # "Python"
concatenation = "Hello, " + "World!"

# Списки
numbers = [1, 2, 3, 4, 5]
first = numbers[0]  # 1
last = numbers[-1]  # 5
sublist = numbers[1:4]  # [2, 3, 4]
numbers.append(6)  # [1, 2, 3, 4, 5, 6]
numbers.remove(3)  # [1, 2, 4, 5, 6]

# Словари
person = {
    "name": "Иван",
    "age": 30,
    "city": "Москва"
}
name = person["name"]
person["email"] = "ivan@example.com"  # добавление
keys = list(person.keys())
values = list(person.values())

# Множества
unique_numbers = {1, 2, 3, 3, 2, 1}  # {1, 2, 3}
set_a = {1, 2, 3}
set_b = {3, 4, 5}
union = set_a | set_b  # {1, 2, 3, 4, 5}
intersection = set_a & set_b  # {3}`,
    completed: true,
    questions: [
      {
        id: 3,
        question: 'Какой тип данных используется для хранения целых чисел?',
        options: ['float', 'str', 'int', 'bool'],
        correctAnswer: 2,
        explanation: 'int используется для целых чисел, float - для дробных.'
      },
      {
        id: 4,
        question: 'Как создать пустой список в Python?',
        options: [
          'list()',
          '[]',
          'Оба варианта верны',
          'new List()'
        ],
        correctAnswer: 2,
        explanation: 'И list() и [] создают пустой список.'
      }
    ]
  },
  {
    id: 3,
    title: 'Условные операторы',
    description: 'Управление потоком выполнения программы с помощью условий.',
    content: `# Простое условие if
age = 18
if age >= 18:
    print("Вы совершеннолетний")
else:
    print("Вы несовершеннолетний")

# Множественные условия (if-elif-else)
score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "D"
print(f"Ваша оценка: {grade}")

# Вложенные условия
temperature = 25
is_summer = True

if temperature > 30:
    if is_summer:
        print("Очень жаркое лето!")
    else:
        print("Необычно тепло для этого времени года")
else:
    print("Температура в норме")

# Логические операторы (and, or, not)
age = 25
has_license = True

if age >= 18 and has_license:
    print("Вы можете водить машину")

if age < 18 or not has_license:
    print("Вы не можете водить машину")

# Тернарный оператор
x = 10
result = "четное" if x % 2 == 0 else "нечетное"
print(f"Число {x} - {result}")

# Проверка вхождения
fruits = ["яблоко", "банан", "апельсин"]
if "банан" in fruits:
    print("Банан есть в списке")

# Сравнение строк
name = "Python"
if name == "Python":
    print("Это Python!")
elif name != "Java":
    print("Это не Java")`,
    completed: false,
    questions: [
      {
        id: 5,
        question: 'Какой оператор используется для добавления альтернативного условия?',
        options: ['else if', 'elif', 'elseif', 'otherwise'],
        correctAnswer: 1,
        explanation: 'В Python используется elif (сокращение от else if).'
      },
      {
        id: 6,
        question: 'Какой логический оператор означает "и" в Python?',
        options: ['&&', 'and', '&', '||'],
        correctAnswer: 1,
        explanation: 'and используется для логического "И".'
      }
    ]
  },
  {
    id: 4,
    title: 'Циклы',
    description: 'Повторение действий с помощью циклов for и while.',
    content: `# Цикл for с range
print("Цикл for с range:")
for i in range(5):  # от 0 до 4
    print(f"Итерация: {i}")

for i in range(2, 6):  # от 2 до 5
    print(f"Число: {i}")

for i in range(1, 10, 2):  # от 1 до 9 с шагом 2
    print(f"Нечетное: {i}")

# Цикл for со списками
fruits = ["яблоко", "банан", "апельсин"]
print("\nЦикл по списку фруктов:")
for fruit in fruits:
    print(fruit)

for index, fruit in enumerate(fruits):
    print(f"Индекс {index}: {fruit}")

# Цикл for со словарями
person = {"name": "Анна", "age": 25, "city": "Москва"}
print("\nЦикл по словарю:")
for key, value in person.items():
    print(f"{key}: {value}")

# Цикл while
print("\nЦикл while:")
counter = 0
while counter < 5:
    print(f"Счетчик: {counter}")
    counter += 1

# Цикл while с условием выхода
password = ""
attempts = 0
while password != "secret" and attempts < 3:
    password = input("Введите пароль: ")
    attempts += 1
    if password != "secret":
        print(f"Неверно! Попыток осталось: {3 - attempts}")

# Конструкции break и continue
print("\nИспользование break и continue:")
for num in range(10):
    if num == 3:
        continue  # пропускаем 3
    if num == 7:
        break     # прерываем цикл при 7
    print(num)

# Вложенные циклы
print("\nВложенные циклы (таблица умножения):")
for i in range(1, 4):
    for j in range(1, 4):
        print(f"{i} x {j} = {i * j}")
    print()  # пустая строка между блоками

# Бесконечный цикл (с break)
while True:
    user_input = input("Введите 'выход' для завершения: ")
    if user_input.lower() == "выход":
        print("Цикл завершен")
        break
    print(f"Вы ввели: {user_input}")`,
    completed: false,
    questions: [
      {
        id: 7,
        question: 'Сколько раз выполнится цикл: for i in range(5):',
        options: ['4', '5', '6', 'Бесконечно'],
        correctAnswer: 1,
        explanation: 'range(5) генерирует числа от 0 до 4 включительно - 5 итераций.'
      },
      {
        id: 8,
        question: 'Как прервать выполнение цикла досрочно?',
        options: ['stop', 'exit', 'break', 'continue'],
        correctAnswer: 2,
        explanation: 'break используется для досрочного прерывания цикла.'
      }
    ]
  },
  {
    id: 5,
    title: 'Функции',
    description: 'Создание собственных функций для повторного использования кода.',
    content: `# Определение простой функции
def greet():
    """Функция приветствия"""
    print("Привет, мир!")

# Вызов функции
greet()

# Функция с параметрами
def greet_person(name):
    print(f"Привет, {name}!")

greet_person("Анна")
greet_person("Иван")

# Функция с возвращаемым значением
def add(a, b):
    """Возвращает сумму двух чисел"""
    return a + b

result = add(5, 3)
print(f"Сумма: {result}")

# Функция с несколькими возвращаемыми значениями
def calculate(x, y):
    sum_result = x + y
    diff = x - y
    product = x * y
    return sum_result, diff, product

s, d, p = calculate(10, 5)
print(f"Сумма: {s}, Разность: {d}, Произведение: {p}")

# Параметры по умолчанию
def power(base, exponent=2):
    """Возведение в степень (по умолчанию квадрат)"""
    return base ** exponent

print(f"5 в квадрате: {power(5)}")        # 25
print(f"2 в кубе: {power(2, 3)}")         # 8

# Именованные аргументы
def create_person(name, age, city="Не указан"):
    return {
        "name": name,
        "age": age,
        "city": city
    }

person1 = create_person("Мария", 25, "Москва")
person2 = create_person(age=30, name="Алексей")
print(person1)
print(person2)

# Функция с переменным числом аргументов
def sum_all(*numbers):
    """Суммирует все переданные числа"""
    total = 0
    for num in numbers:
        total += num
    return total

print(f"Сумма: {sum_all(1, 2, 3, 4, 5)}")  # 15
print(f"Сумма: {sum_all(10, 20)}")          # 30

# Лямбда-функции (анонимные функции)
square = lambda x: x ** 2
print(f"Квадрат 4: {square(4)}")  # 16

# Использование lambda с map
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x ** 2, numbers))
print(f"Квадраты: {squared}")

# Рекурсивная функция
def factorial(n):
    """Вычисляет факториал числа"""
    if n == 0 or n == 1:
        return 1
    else:
        return n * factorial(n - 1)

print(f"Факториал 5: {factorial(5)}")  # 120

# Документирование функции
def multiply(a, b):
    """
    Умножает два числа.
    
    Args:
        a (int или float): Первое число
        b (int или float): Второе число
        
    Returns:
        int или float: Результат умножения
    """
    return a * b

help(multiply)  # вывод документации`,
    completed: false,
    questions: [
      {
        id: 9,
        question: 'Какой ключевой слово используется для определения функции?',
        options: ['function', 'def', 'func', 'define'],
        correctAnswer: 1,
        explanation: 'def - сокращение от define, используется для определения функций.'
      },
      {
        id: 10,
        question: 'Что делает оператор return в функции?',
        options: [
          'Завершает выполнение программы',
          'Возвращает значение из функции',
          'Выводит текст на экран',
          'Создает цикл'
        ],
        correctAnswer: 1,
        explanation: 'return возвращает значение из функции и завершает ее выполнение.'
      }
    ]
  },
  {
    id: 6,
    title: 'Работа с файлами',
    description: 'Чтение и запись данных в файлы на Python.',
    content: `# Запись в файл
with open("example.txt", "w", encoding="utf-8") as file:
    file.write("Привет, мир!\\n")
    file.write("Это пример записи в файл.\\n")
    file.write("Python делает работу с файлами простой.\\n")

# Чтение из файла
print("Чтение всего файла:")
with open("example.txt", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)

# Построчное чтение
print("\\nПострочное чтение:")
with open("example.txt", "r", encoding="utf-8") as file:
    lines = file.readlines()
    for line in lines:
        print(f"Строка: {line.strip()}")

# Добавление в файл
with open("example.txt", "a", encoding="utf-8") as file:
    file.write("Добавленная строка.\\n")

# Работа с JSON файлами
import json

# Запись данных в JSON
data = {
    "name": "Иван",
    "age": 30,
    "skills": ["Python", "JavaScript", "SQL"],
    "is_student": False
}

with open("data.json", "w", encoding="utf-8") as file:
    json.dump(data, file, ensure_ascii=False, indent=2)

# Чтение JSON
with open("data.json", "r", encoding="utf-8") as file:
    loaded_data = json.load(file)
    print(f"\\nЗагруженные данные: {loaded_data}")

# Обработка исключений при работе с файлами
try:
    with open("nonexistent.txt", "r") as file:
        content = file.read()
except FileNotFoundError:
    print("Файл не найден!")
except IOError:
    print("Ошибка ввода-вывода!")
finally:
    print("Блок finally выполняется всегда.")

# CSV файлы
import csv

# Запись CSV
with open("students.csv", "w", newline='', encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["Имя", "Возраст", "Оценка"])
    writer.writerow(["Анна", 20, 4.5])
    writer.writerow(["Иван", 22, 4.2])
    writer.writerow(["Мария", 21, 4.8])

# Чтение CSV
with open("students.csv", "r", encoding="utf-8") as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)`,
    completed: false,
    questions: [
      {
        id: 11,
        question: 'Какой режим открывает файл для чтения?',
        options: ['"w"', '"r"', '"a"', '"x"'],
        correctAnswer: 1,
        explanation: '"r" - режим чтения (read).'
      },
      {
        id: 12,
        question: 'Какой метод используется для построчного чтения файла?',
        options: ['read()', 'readline()', 'readlines()', 'lines()'],
        correctAnswer: 2,
        explanation: 'readlines() читает все строки файла в список.'
      }
    ]
  },
  {
    id: 7,
    title: 'Классы и ООП',
    description: 'Объектно-ориентированное программирование в Python.',
    content: `# Определение класса
class Dog:
    """Класс, представляющий собаку"""
    
    # Атрибут класса (общий для всех экземпляров)
    species = "Canis familiaris"
    
    def __init__(self, name, age):
        """Конструктор класса"""
        self.name = name    # атрибут экземпляра
        self.age = age      # атрибут экземпляра
    
    def bark(self):
        """Метод для лая"""
        return f"{self.name} говорит: Гав!"
    
    def describe(self):
        """Метод для описания собаки"""
        return f"{self.name} - {self.age} лет, вид: {self.species}"

# Создание объектов (экземпляров класса)
dog1 = Dog("Бобик", 3)
dog2 = Dog("Шарик", 5)

print(dog1.bark())         # Бобик говорит: Гав!
print(dog2.describe())     # Шарик - 5 лет, вид: Canis familiaris

# Наследование
class GermanShepherd(Dog):
    """Класс немецкой овчарки, наследуется от Dog"""
    
    def __init__(self, name, age, color):
        super().__init__(name, age)
        self.color = color
    
    def guard(self):
        """Специальный метод охраны"""
        return f"{self.name} охраняет территорию!"
    
    # Переопределение метода
    def bark(self):
        return f"{self.name} говорит: РРРР! Гав!"

gs_dog = GermanShepherd("Рекс", 4, "черно-подпалый")
print(gs_dog.bark())       # Рекс говорит: РРРР! Гав!
print(gs_dog.guard())      # Рекс охраняет территорию!

# Инкапсуляция (приватные атрибуты)
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.__balance = balance  # приватный атрибут
    
    def deposit(self, amount):
        """Внесение денег"""
        if amount > 0:
            self.__balance += amount
            return f"Внесено {amount}. Новый баланс: {self.__balance}"
        return "Сумма должна быть положительной"
    
    def withdraw(self, amount):
        """Снятие денег"""
        if 0 < amount <= self.__balance:
            self.__balance -= amount
            return f"Снято {amount}. Новый баланс: {self.__balance}"
        return "Недостаточно средств"
    
    def get_balance(self):
        """Геттер для баланса"""
        return self.__balance

account = BankAccount("Иван", 1000)
print(account.deposit(500))    # Внесено 500. Новый баланс: 1500
print(account.withdraw(200))   # Снято 200. Новый баланс: 1300
print(f"Баланс: {account.get_balance()}")  # Баланс: 1300

# Полиморфизм
class Cat:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        return f"{self.name} говорит: Мяу!"

def animal_speak(animal):
    """Функция демонстрирует полиморфизм"""
    print(animal.speak())

dog = Dog("Бобик", 3)
cat = Cat("Мурка")

animal_speak(dog)  # Бобик говорит: Гав!
animal_speak(cat)  # Мурка говорит: Мяу!

# Статические методы и методы класса
class MathOperations:
    PI = 3.14159
    
    @staticmethod
    def add(a, b):
        """Статический метод"""
        return a + b
    
    @classmethod
    def circle_area(cls, radius):
        """Метод класса"""
        return cls.PI * radius ** 2

print(f"Сумма: {MathOperations.add(5, 3)}")              # 8
print(f"Площадь круга: {MathOperations.circle_area(2)}") # 12.56636

# Магические методы (dunder methods)
class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    
    def __str__(self):
        """Вызывается при преобразовании в строку"""
        return f"Vector({self.x}, {self.y})"
    
    def __add__(self, other):
        """Сложение векторов"""
        return Vector(self.x + other.x, self.y + other.y)
    
    def __len__(self):
        """Длина вектора"""
        return int((self.x ** 2 + self.y ** 2) ** 0.5)

v1 = Vector(2, 3)
v2 = Vector(1, 4)
v3 = v1 + v2
print(v3)           # Vector(3, 7)
print(f"Длина: {len(v1)}")  # Длина: 3`,
    completed: false,
    questions: [
      {
        id: 13,
        question: 'Какой метод вызывается при создании нового объекта класса?',
        options: ['__new__', '__init__', '__create__', 'constructor'],
        correctAnswer: 1,
        explanation: '__init__ - конструктор класса, вызывается при создании объекта.'
      },
      {
        id: 14,
        question: 'Что такое наследование в ООП?',
        options: [
          'Сокрытие реализации',
          'Создание нового класса на основе существующего',
          'Использование одного имени для разных методов',
          'Объединение данных и методов'
        ],
        correctAnswer: 1,
        explanation: 'Наследование позволяет создавать новый класс на основе существующего.'
      }
    ]
  },
  {
    id: 8,
    title: 'Модули и пакеты',
    description: 'Организация кода с помощью модулей и пакетов.',
    content: `# Импорт модулей
import math
import random
import datetime
from collections import Counter

# Использование модуля math
print("Модуль math:")
print(f"Квадратный корень из 16: {math.sqrt(16)}")
print(f"Число π: {math.pi}")
print(f"Синус 90 градусов: {math.sin(math.radians(90))}")
print(f"Факториал 5: {math.factorial(5)}")

# Использование модуля random
print("\\nМодуль random:")
print(f"Случайное число от 1 до 10: {random.randint(1, 10)}")
print(f"Случайный элемент из списка: {random.choice(['яблоко', 'банан', 'апельсин'])}")
random.shuffle(numbers := [1, 2, 3, 4, 5])
print(f"Перемешанный список: {numbers}")

# Модуль datetime
print("\\nМодуль datetime:")
now = datetime.datetime.now()
print(f"Текущая дата и время: {now}")
print(f"Год: {now.year}, Месяц: {now.month}, День: {now.day}")
print(f"Часы: {now.hour}, Минуты: {now.minute}, Секунды: {now.second}")

# Работа с датами
today = datetime.date.today()
birthday = datetime.date(2024, 12, 31)
days_until = (birthday - today).days
print(f"До Нового года осталось {days_until} дней")

# Форматирование дат
formatted = now.strftime("%d.%m.%Y %H:%M:%S")
print(f"Форматированная дата: {formatted}")

# Создание собственного модуля
"""
Создайте файл mymodule.py со следующим содержимым:

# mymodule.py
def greet(name):
    return f"Привет, {name}!"

def add(a, b):
    return a + b

PI = 3.14159
"""

# Импорт собственного модуля
# import mymodule
# print(mymodule.greet("Мир"))
# print(mymodule.add(2, 3))

# Импорт конкретных функций
# from mymodule import greet, add
# print(greet("Анна"))
# print(add(5, 3))

# Создание пакетов
"""
Структура пакета:
mypackage/
    __init__.py
    module1.py
    module2.py
    subpackage/
        __init__.py
        module3.py
"""

# Встроенные модули Python
import os
import sys
import json
import csv

# Модуль os
print("\\nМодуль os:")
print(f"Текущая рабочая директория: {os.getcwd()}")
print(f"Имя пользователя: {os.getenv('USERNAME', 'не указано')}")

# Создание и удаление директорий
if not os.path.exists("test_dir"):
    os.mkdir("test_dir")
    print("Создана директория test_dir")
    # os.rmdir("test_dir")  # удаление директории

# Модуль sys
print("\\nМодуль sys:")
print(f"Версия Python: {sys.version}")
print(f"Платформа: {sys.platform}")
print(f"Аргументы командной строки: {sys.argv}")

# Модуль collections
print("\\nМодуль collections:")
words = ["apple", "banana", "apple", "orange", "banana", "apple"]
counter = Counter(words)
print(f"Счетчик слов: {counter}")
print(f"Apple встречается {counter['apple']} раз")

# Создание псевдонимов для модулей
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

print("\\nПопулярные псевдонимы:")
print("import numpy as np")
print("import pandas as pd")
print("import matplotlib.pyplot as plt")

# Проверка установленных модулей
try:
    import requests
    print("\\nМодуль requests установлен")
except ImportError:
    print("\\nМодуль requests не установлен")

# Установка модулей через pip
"""
pip install requests          # установка пакета
pip install pandas numpy      # установка нескольких пакетов
pip install package==1.0.0    # установка конкретной версии
pip freeze > requirements.txt # сохранение зависимостей
pip install -r requirements.txt # установка из файла
"""

# Виртуальные окружения
"""
python -m venv venv          # создание виртуального окружения
source venv/bin/activate     # активация (Linux/Mac)
venv\\Scripts\\activate      # активация (Windows)
deactivate                   # деактивация
"""`,
    completed: false,
    questions: [
      {
        id: 15,
        question: 'Какой модуль используется для математических операций?',
        options: ['random', 'datetime', 'math', 'os'],
        correctAnswer: 2,
        explanation: 'Модуль math содержит математические функции и константы.'
      },
      {
        id: 16,
        question: 'Как импортировать модуль под другим именем?',
        options: [
          'import module as m',
          'rename module m',
          'module alias m',
          'import m from module'
        ],
        correctAnswer: 0,
        explanation: 'Ключевое слово as создает псевдоним для модуля.'
      }
    ]
  }
];