// 1.⁠ ⁠მარტივი გამრავლება
// ფუნქციამ უნდა მიიღოს ორი რიცხვი და დააბრუნოს მათი ნამრავლი. მაგალითად, თუ არგუმენტები არიან 3 და 4, ფუნქციამ უნდა დააბრუნოს 12.

function multiply(a, b, op) {
  switch (true) {
    case op === "*":
      return `Answer is: ${a * b}`;
    default:
      break;
  }
}
console.log(multiply(7, 2, "*"));

// 2.⁠ ⁠ასაკის შემოწმება
// ფუნქციამ უნდა მიიღოს ასაკი და დააბრუნოს "შენ ხარ სრულწლოვანი", თუ ასაკი 18-ზე მეტია ან ტოლია, წინააღმდეგ შემთხვევაში უნდა დააბრუნოს "შენ ხარ არასრულწლოვანი".

function checkAge(age) {
  switch (true) {
    case age >= 18:
      return "შენ ხარ სრულწლოვანი";
    default:
      "კარგად";
      break;
  }
}
console.log(checkAge(18));

//  3.⁠ ⁠რიცხვი ლუწია თუ კენტი
// ფუნქციამ უნდა მიიღოს რიცხვი და გამოითვალოს, თუ ის ლუწია ან კენტი და დააბრუნოს შესაბამისი ტექსტი.

function isEvenOrOdd(num) {
  switch (true) {
    case num % 2 === 0:
      return "რიცხვი ლუწია";
    default:
      return "რიცხვი კენტია";
  }
}
console.log(isEvenOrOdd(7));

//  4.⁠ ⁠switch case – დღეების დასახელება
// ფუნქციამ უნდა მიიღოს 1-დან 7-მდე რიცხვი და switch case-ების გამოყენებით დააბრუნოს შესაბამისი დღის სახელი (მაგ. 1 - ორშაბათი, 2 - სამშაბათი და ა.შ.).

function getDayName(dayNumber) {
  switch (true) {
    case dayNumber == 1:
      return "დღეს ორშაბათია";
    case dayNumber == 2:
      return "დღეს სამშაბათია";
    case dayNumber == 3:
      return "დღეს ოთხშაბათია";
    case dayNumber == 4:
      return "დღეს ხუთშაბათია";
    case dayNumber == 5:
      return "დღეს პარასკევია";
    case dayNumber == 6:
      return "დღეს შაბათია";
    case dayNumber == 7:
      return "დღეს კვირაა";
    default:
      return "არასწორი დღე !";
  }
}

console.log(getDayName(1));

//  5.⁠ ⁠ორი რიცხვის შედარება
// ფუნქციამ უნდა მიიღოს ორი რიცხვი და დააბრუნოს "პირველი რიცხვი უფრო დიდია", "მეორე რიცხვი უფრო დიდია" ან "ორივე რიცხვი ტოლია".

function compareNumbers(a, b) {
  switch (true) {
    case a == b:
      return "ტოლია";
    case a > b:
      return "პირველი რიცხვი უფრო დიდია";
    case a < b:
      return "მეორე რიცხვი უფრო დიდია";
    default:
      "კარგად";
      break;
  }
}
console.log(compareNumbers(7, 14));

//  6.⁠ ⁠ოთხი მოქმედების კალკულატორი
// ფუნქცია უნდა მიიღოს ორი რიცხვი და ოპერატორი (+, -, *, /) და შესაბამისი ოპერატორის მიხედვით გამოითვალოს შედეგი.

function calculator(a, b, operator) {
  switch (true) {
    case operator == "+":
      console.log(a + b);
      break;
    case operator == "-":
      console.log(a - b);
      break;
    case operator == "*":
      console.log(a * b);
      break;
    case operator == "/":
      console.log(a / b);
      break;
    default:
      break;
  }
}
calculator(7, 7, "+");

//  7.⁠ ⁠ტემპერატურის კონვერტორი
// ფუნქცია უნდა მიიღოს ტემპერატურა ცელსიუსში და დააბრუნოს ფარენჰეიტში კონვერტირებული მნიშვნელობა. ფორმულა:
// F=C×9/5+32.

function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

console.log(celsiusToFahrenheit(32));

//  8.⁠ ⁠მაქსიმალური რიცხვის პოვნა
// ფუნქციამ უნდა მიიღოს სამი რიცხვი და დააბრუნოს მათ შორის მაქსიმალური მნიშვნელობა.

function findMax(a, b, c) {
  switch (true) {
    case a > b && a > c:
      return "პირველი არის ყველაზე დიდი მნიშვნელობა";
    case b > a && b > c:
      return "მეორე არის ყველაზე დიდი მნიშვნელობა";
    case c > a && c > b:
      return "მესამე არის ყველაზე დიდი მნიშვნელობა";
    default:
      return "კარგად";
  }
}
console.log(findMax(10, 7, 2));

//  9.⁠ ⁠რიცხვი დადებითია თუ უარყოფითი
// ფუნქციამ უნდა მიიღოს რიცხვი და შეამოწმოს, დადებითია თუ უარყოფითი. დააბრუნოს შესაბამისი ტექსტი.

function checkSign(num) {
  if (num < 0) {
    return "რიცხვი უარყოფითია";
  } else if (num > 0) {
    return "რიცხვი დადებითია";
  }
}
console.log(checkSign(3));

// 10.⁠ ⁠switch case – თვეების დასახელება
// ფუნქციამ უნდა მიიღოს 1-დან 12-მდე რიცხვი და switch case-ების გამოყენებით დააბრუნოს შესაბამისი თვის სახელი (მაგ. 1 - იანვარი, 2 - თებერვალი და ა.შ.).

function getMonthName(monthNumber) {
  switch (true) {
    case monthNumber == 1:
      return "იანვარია";
    case monthNumber == 2:
      return "თებერვალი";
    case monthNumber == 3:
      return "მერტი";
    case monthNumber == 4:
      return "აპრილი";
    case monthNumber == 5:
      return "მაისი";
    case monthNumber == 6:
      return "ივნისი";
    case monthNumber == 7:
      return "ივლისი";
    case monthNumber == 8:
      return "აგვისტო";
    case monthNumber == 9:
      return "სექტემბერი";
    case monthNumber == 10:
      return "ოქტომბერი";
    case monthNumber == 11:
      return "ნოემბერი";
    case monthNumber == 12:
      return "დეკემბერი";
    default:
      return "არასწორი თვე";
      break;
  }
}
console.log(getMonthName(5));

// 11.⁠ ⁠გამრავლების მნიშვნელობა
// ფუნქცია უნდა მიიღოს ერთი რიცხვი და თუ რიცხვი 5-ის ტოლია ან მეტი, დააბრუნოს მისი ნამრავლი 10-ზე. წინააღმდეგ შემთხვევაში დააბრუნოს "რიცხვი მცირეა".

function multiplyIfGreaterThanFive(num) {
  if (num >= 5) {
    return num * 10;
  } else {
    return "რიცხვი მცირეა";
  }
}
console.log(multiplyIfGreaterThanFive(5));

// 12.⁠ ⁠switch case – სეზონის შემოწმება
// ფუნქციამ უნდა მიიღოს 1-დან 4-მდე რიცხვი და switch case-ებით დააბრუნოს შესაბამისი სეზონი (1 - გაზაფხული, 2 - ზაფხული, 3 - შემოდგომა, 4 - ზამთარი).

function getSeason(seasonNumber) {
  switch (true) {
    case seasonNumber == 1:
      return "გაზაფხული";
    case seasonNumber == 2:
      return "ზაფხული";
    case seasonNumber == 3:
      return "შემოდგომა";
    case seasonNumber == 4:
      return "ზამთარი";
    default:
      return "არასწორი სეზონი";
  }
}
console.log(getSeason(3));

// 13.⁠ ⁠მარტივი აღრიცხვის ფუნქცია
// ფუნქციამ უნდა მიიღოს ფასის მნიშვნელობა და შეამოწმოს, არის თუ არა იგი 100-ზე მეტი. თუ კი, დააბრუნოს "ფასი მაღალია", წინააღმდეგ შემთხვევაში დააბრუნოს "ფასი ნორმალურია".

function checkPrice(price) {
  if (price >= 100) {
    return "ფასი მაღალია";
  } else {
    return "ფასი ნორმალურია";
  }
}
console.log(checkPrice(101));

// 14.⁠ ⁠switch case – მათემატიკური ოპერატორების შემოწმება
// ფუნქცია უნდა მიიღოს ორი რიცხვი და ოპერატორი (+, -, *, /) და switch case-ების გამოყენებით დააბრუნოს შესაბამისი მოქმედების შედეგი.

function switchCalculator(a, b, operator) {
  switch (true) {
    case operator == "+":
      return a + b;
    case operator == "-":
      return a - b;
    case operator == "*":
      return a * b;
    case operator == "/":
      return a / b;
    default:
      break;
  }
}
console.log(switchCalculator(10, 13, "*"));

// 15.⁠ ⁠რიცხვების დადებითი ჯამი
// ფუნქციამ უნდა მიიღოს ორი რიცხვი და თუ ორივე დადებითია, დააბრუნოს მათი ჯამი. წინააღმდეგ შემთხვევაში დააბრუნოს "მინიმუმ ერთი რიცხვი უარყოფითია".

function positiveSum(a, b) {
  if (a > 0 && b > 0) {
    return a + b;
  } else {
    return "მინიმუმ ერთი რიცხვი უარყოფითია";
  }
}
console.log(positiveSum(7, 5));
