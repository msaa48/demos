// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "مركز التفوق التعليمي\"لتأسيس الاطفال\"",
  "kind": "سنتر",
  "about": "مركز التفوق التعليمي\"لتأسيس الاطفال\" — سنتر في العسيرات (أولاد بهيج). الكورسات والمواد: تأسيس عربي وإنجليزي — ابتدائي.",
  "phone": "01060979185",
  "whatsapp": "201060979185",
  "address": "محافظة سوهاج/مركز العسيرات/قرية أولادبهيج/نجع الشيخ يوسف",
  "facebook": "facebook.com/105394455252886",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01060979185",
    "آخر بوست على الصفحة: 21/11/2021"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر"
    },
    {
      "name": "العنوان",
      "note": "محافظة سوهاج/مركز العسيرات/قرية أولادبهيج/نجع الشيخ يوسف"
    },
    {
      "name": "التليفون",
      "note": "01060979185"
    },
    {
      "name": "آخر بوست",
      "note": "21/11/2021"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/105394455252886"
    }
  ],
  "courses": [
    {
      "name": "تأسيس عربي وإنجليزي",
      "facts": [
        "المادة: تأسيس عربي وإنجليزي",
        "المكان: محافظة سوهاج/مركز العسيرات/قرية أولادبهيج/نجع الشيخ يوسف",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01060979185"
      ]
    },
    {
      "name": "ابتدائي",
      "facts": [
        "المادة: ابتدائي",
        "المكان: محافظة سوهاج/مركز العسيرات/قرية أولادبهيج/نجع الشيخ يوسف",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01060979185"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [
    {
      "title": "معلومات سريعة",
      "points": [
        "info"
      ]
    }
  ],
  "calls": [],
  "projectsTitle": "البرامج",
  "pulseRe": "المركز|واتساب|الصفوة",
  "vars": {
    "n": "#2b2f36",
    "n2": "#171a1f",
    "gd": "#a3e635",
    "bg": "#f4f5f2",
    "t": "#1f2429",
    "h": "#3f4650",
    "g2": "#a3e635",
    "lt": "#eef7dd"
  },
  "keepWm": true,
  "slug": "edu-80",
  "short": "مركز التفوق",
  "sub": "سنتر — العسيرات (أولاد بهيج)",
  "of": "مركز التفوق",
  "chips": [
    "تأسيس عربي وإنجليزي",
    "ابتدائي"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGFlMDAxMDAwMDgzMDQwMDAwMjkwNzAwMDA0NjA4MDAwMDM2MDkwMDAwMmQwZDAwMDAzMDEzMDAwMGJkMTMwMDAwYTUxNDAwMDA2ODE1MDAwMDk2MWMwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAyQDIAwEiAAIRAQMRAf/EAKsAAAEFAQEAAAAAAAAAAAAAAAABAgMFBgcEEAACAgIAAwUGBQQDAAAAAAABAgADBBEFEiEQEyAwMRQiQVFhcTJAQlBSM4GRsRUjYBEAAQMBBQQIAwcFAQAAAAAAAQACESEDEBIxUSJBYYETMDJScZGx0UKh4QQgQGJyksEUIzNg8HMSAAIBAgQFBQEBAQEAAAAAAAERACExQVFhcRCBkaGxIDDB0fDh8UBQ/9oADAMBAAIAAwAAAAHrqtER4xwAAKIoAAAADHtQaitQAAAAEEBUQB3J+rcpDrgICqigoRqSNhljVJKf1xyTTVti9r0hfIxEUQQBQQQAAEBQTlPV+UB1wAAFQQg8Eb/O6BlNY+OW3dWr4hMtdp0gwFnZ+TW56f3yefK7ShvnsFe6N0RKBESgR8k6/wAgDratVBRGIr66OprvYtp5PXlp1ypLeLntPqMZovFsMndZT1+LXW+WmiWHW5rSxrI5ixPcIKKIKLyHr3IQ60INHAiDqaeqrfZKvmzfh9beh57w21eyfA+q1g6vQaTIES+aG/8AUzSTV3vqppFZn2mkKm2VQBynI+ucjDrCtAcrKYL2OonidW5LoOI89laRxlVS0eO3+H1k/fMHuOfPhLqq2CMzN15LqoLGtd5ppLmRFkeAKpyPrnIw6sAC5HWgZDXZG/D14HofP4fX6Amoa6n8UG/1czc0/Q+qCTwWtBUNkdFoYEq9SrvTMrmLJI4ADkfXORh1YAAAMf6LbGKdFyWriZJQ+bT+eGHOuvIfXHPHUeXytU9d9EnnnyvPZ7zvTsZsX+B5mrBS3GqrHcj63yQTqwAAARYrdQBl9fy7ZhbxezMNk0HmxV82S59GfoB2/wAJj/M241ubh3Sz3OkzdA6llvjQjHDR/jfyXq3KQ6sKgKgAqAhW5DoXgUyO7zPrCbn3QbZvs4MdsqW23KTq9wJy/wB3TA8PM9ZoB0AA7xgAHKercpDqwAKIAAAABT5Do8Ic91cVOpf2nMrMNp6OfbEJqeikDZc79e0CxcKggAHKercpDqwAAKCAAA4EFQEFEERyKQpOoVtiKEUiogqKKA4BnKer8oDqwADmuBEcgI9rgAUEFAaj0BiooIooIOUGqAKKAck65yMP/9oACAEBAAEFAv3kxTvsQ7H5MxX5oZjP0tflGP8Ahitv8nd7rNkbUNo2OWlNoWNYbSOnbmbEx2LWdmpqampqa8LbntEusDRKoOk3Lnrrh4jFOXZFpyYvfCb3KG03m317FS7PZk5/JExeaYN1Ja6zkHtLzHu7yHpMY7s8s7jPYI1rGU+kz8rkmDgaltItWqgYVmWu1mIvXJvmGnnZGpT6W290mDTztZcqJXxlWbjP9GhudLDWC1xMROcqvKPMZ2ndMZX7r8Tcs7L3aOne1rw+3efl+0tWvKt/45hz2hYDvsvch8dy3lExTzPiDvcixtkHR4xvmp/HLTtoBquYp6yz3mA15GVea1x++jgvOUKvC/Ts4n1oxV5rbG5RFXmLoCDQ0pr5JbcEmOu/Jysd+Y8RK9j+nDvwdnEjqjg9HM+Y/ZjU8stfmIYznMrq54Brysi253xqzXXMQctkVeY5hOTbWq4lZPMcfGmRb21448ziCHeMTXbL07u40HmtqdpVyUAUO8rxwktv121U8s79PMygprwLq6ZuWVhxXvT6E9oWHJj2luxKWaV1BJxS4r2cLuLCZOb3LU5aWnxsvMMhXxJRSqWRtgVXLZCgM9nWdwkCARnCzJ4lLG9rXu23gYxpWZ1IsswsTuB5FiCwOhS3Hv8AcmVic0TiT1leJ1GNxKoS3irGWWtYYCRKeKT/AJKmXcTZph4vdDysijvhWxZ1zW7L8VbpfgPX4acCyyHhVgg4XZMbBWnzbMeu2U0cjNn0gY15tEehHh4bSYvDqREqVPyWbUbqjloj49tkx7n5zmJzmxQWvVSrhgcisJjWNkMbhyNZukecyBpl0PZKcPIpliWpjX5tbvZYtj4f9GjJXlWhu9oqZracWur8mes7tdFPdx8daRFUL/5L/9oACAEDAAE/AfyGvSGs82tR10SIfJWst6dYqLyqXHWd7s75PSCvvCWCdfn+mPj69WXcdIvjx6GJBU6/vLTtj9IoVBzv6fpT+X1+0tyjZ9F+CjpqMZuL48VOu2IWd3zWa/SfeP2Eyr+8f6Dov2+HY3YDCdQHwqNnrBb7lpHwAUf3hg9I01EBhO5rxVHddo+fX/HZvQnrHPwgBirrx1vy/Y9DCNQ/eFvlFTcw+F96vNvW5fV3TFT8IamA5tdPn461DdCdb+MbAcdeUsPmJXw6xvRNfUzG4UF6t1+kcWY40i8y/wAf4xse24liCCevX0EuvPL3Ybaj/fkY+a9Xx5h8j6ReML8Vj8YX9Kk/3jcVsJ2NAfLUuzrLPU/46ftf/9oACAECAAE/AfPJhbpuC8FS3yldnMoaA78lrQvr0l15UtyH3W6/aDMU+4HLb9VEorchRvSfL6QSs6O5cdn014jMrIXRVgf8TOcnlQfGcL4YK9M/Vv8AUVV0fnMdAR1jVbbpLvX7eIzLs2CqqWPzmPiixlsI6p0I+sTIHPyzkG116THXZaWf9YJELc0LagO/DYdA6Eqr7sHfqephb3t/WYzbr39JiD1Mzm6alYO4Tvp4jLBsGKpJ169ZSClar8TOlSzIt54oJiprxsIlKoeae1AdZZeWgQtPw9IDN+MidJ0nNOhm5rxDsInLOScsA/a//9oACAEBAQY/Av8AUf8AqXRp+HxBRvVFVGVAoPuNMwgTXraKCCEIVVS6Xx4DNRZ2Y51PkF3eQH1X+VvlKrgd5t91Vv8AIVo3j107wuAvw2dT3tF0ls7AzV2ZTmMEYcj3hqpWarmLjxnrKLshZo3dG3tHteyD357hp9UWuyKb8QtNnEYo72PqhwunQLCOaLuXXcUUX+Xijavyb8yi8nZAUFpaDv8AdccbY8aph1aD5hHYMjjAUDZGgUBR1uy3ncE2zG71KbZjdmnWW81b4iq2m4GjNxiAg1nZGXE6oDugDyTrnHh9ym4Iz1c80XcS7+Ajcyuw4ZbpCZ+pvrc7xuH5jcRc1vGT1OzBe4hrRxdqj0uA6FvotB6p0aFWjuA/m+zOjoVmPzD5VROl0aoNy05LJcVqUXHqekYASMDgN7nMJp+0qX2Foxm91DHjcfBWovYNXz5I2m5vqfosPO6Tmbs1mfNcNerfYsYyIEucdzuCY0mS1sSOF1uzx+R+t0IWdnUMoP5P1QbmfUqTmsTuQUed+1n1lm9rzZuLhZl47rq+uSdYl5tAGBwLqltYINzLXc7ZdzyRjKc1gZ/bZ8doczwb7rDYiTvdmpPz9lqdSqZ3yc/RRibPj1jg+MJEV45fNNsgx3TTFpTIjeTpcWnIquYoeS2mzxzX0VAuGl/FBg353Oafhy8Dc0RIOfBENMx1BGqx2ZDsYZZux6ijXE/IqbW16T7RE1oAD3RdQTw1WyeW8KoC+qyWSkmAosv3eyEf5GbtRwUYTPgji7Tv+FwDD/cOY3Aap0wSfQdSWuqCFgtmOtQbPCxzKu2Tn+oTuVn0khxOHaETpOkgXY7M4bT1UWjZjkfZVkcvZZk8lsNjxqtozdIpG9RaDmPZZn9pUWYj1Uuq92ft1Yrhc0y12hVr/VPaMDY6PJhafj4rpDRjtmxsvif+a6ueuioMQ1Ht93LCNSqFpVS0fNTm7XrRjYHRlKdbW0TUN7rGBA4+1lQ15RMcVkMu0DLT4b/GbtpoKyI5rsz4lUaB+CewZkU5HJdNk4NwPsnbLxxbNChhhn9TaPc3EOy0DTeSnWT4LmAHEKAh3DcUGNcwmYO1XlrVQXAHPNFpNQ3Gf06oEVBqF0mMYO9NF0s4WfAzWd7v4Cc5pDoBy1G5NtRbuNu6IaDSe7g6+oBjUSqYHN7rpEHUObVOItGue/MOnlDs/kugNgZEQ9u0M5nvAqyFMMnpC9kUjLaGq+0uaQWt+z4ZGU1Ksv8AzZ6BWlnaMdaYLV0AMxeGVFZ2llYmxA7cw3E39IlfaLNlphssU7Int5gHctloECJivn+EjCIO6KLCDh0jd4Ihs7Rkk1JJugCBwp/qX//aAAgBAQIBPyH/AMY/8dp2iIOYfCvansV8f8jql8N4MKUIoRmylp2jM2zb+RyeQ3h9xhKlyLYbZ9YTxfrXsMOgx4vAGsMKGEaCIlRAWgkGvSAlYNvuAg28cTQkhIoSNfiMAIuu4/fHBe2AA16TY/IgEFs5H+wSzE4LCMDtusTEsAcox1gJoHmOQvvSHBSPUT8ZmWJCc+w+kxov1kIF9yzfDtAeC6dYPuBBBaCsYUt9e8DCVNxiJcsw/HeEuaQT5CcGzAntvDhWlzXrXtz5CDXlcVIqFr0OGSMCe7ADMwlLp0AClUEHeH+wkZoA3yhTMhnnXgPa0HNzzIGZRTyAQK2vgS8rC0AwwBVGpxyG8CpwktshPwsN4K5h5jUZEYGV6TpGHUCgCswQgVZnbPgYnhRzMdi58Nut5cLGjXE8B7I4hTbLti4bBkXysZn0AhzwRxmYlnHq+XmJzMO50pmSVAQ/kDIK1BeCYgc+A/BhStzG7DABUCCKhdYGoflZvDAFU9h9QQAsAh7hKvDqG3U6CGuIqc1GENKo85goxTP6x5gq2R6j/SzCCiqobNCHQ54SiYw4AxLdaZSod6e5qDZYDrA4X0ABO8+BwCtgAB1L+Ik37UijFRwqoQjbnGcmKAefn2HwEAScLzmTohDGBXL5FGbXsIuIwrK45ZD0XENiL8p+9lhEbsy7U4E1oTsLcsefAmQIfNrgYuPQAYc4OwAbepxwAAlsmlRHQgTqohbQEcgakCdiDjCqFE1OKZaQqhVHyMFad7Ee54hnfeA/QmvPffSaKHzw78DgG/4+UZQEIAn7BRIupflACCwR8wxVRNH5+uXsucPoOBmkSKl4jbQBSB8gqs4C6hVygMeZ+JTjgvBHxxzzNyB/YxrKGv1+cpgcatsPvggpAtkP74lTwsNoFYhsSIS/chzyx5ttYIABQDD2kPh1EEZFB5i+EFGEYA2C+k/GZukJzCOE4Ax8QbKD8L1tB1KkBDM1Nc6D4hyVCNf3gRCDr8h+ogEbns4L9jAACDyYDSCm3tjLEiUdU9PMYfPjAKqIZ0IcEV17xiO/xCQBqLIwGSMyQRgX3JaTk9ipbCugsIWsvE6xXrPI2EDTXmwEJOMFZ4mgP5IvuElBgbQaC6hzgonIFkWESucDK0IBBp210APOWGBba8jWEkfKKHzvHmUNC9MOkTZjaA5u9Jcysig4YAhmf1ZYK5jhtAhpArIUYBAXMt7RCFaJoY6lOSpvwt7DPECUF3cZnA7EU9gRSwEHOuI1yhYPMT0iLPuQZsCBVMMvMO96cDILArgTIGzy7nEA3YuVCYgi95fxCXAjYoBZuZMtYDlBZCFiYUulrvyfJ6QhtkQbXVfRbWa6kmb8QoUEDGQFA3qSenBrgF6hFCOC7wzEmKjkCurPF+oNzYEZ/s9oJBEDUXg6sBqN1DD4XVpEGwWqlaPgUuUKDSSMdeuho8oODv8A4l4b5+WEs2xLyUJRAaqnQU7mMBjweHxwOsaoBcGLAJy+Qt46Qq7f8JUeRozU9AAV5jrGZ3W7GvF+wMJknuPLfEWUQwGU1YmqrEIYg9JRiNHgHsVYgK2nftB1KGwUP8aGVdHu87vM/fhfiK0FTLh+bQX8bwxRtyPgx6iZgnsU5W2VNv8AX7t4XaGR/IUuXQHJk6Bi55RLya9KYoXIKMBsDdMm/IrAINOHjQ+bzxEITEG4P1OzQP8ATF/wlN6YSAscikd4NUCygBBBsshA1CILgABk6YAByYlWxhiWOGpBVjUFUVCClGNACFgxWJwSIgKEASAUTXBlRFlcRoH8QyaYJmCGD0hwSQJQDQVQi5dN4KGYQQEhow8xqC8NBm9MEOLeV5QV0RDEMBau5MIoO6DGD95flpSbOD0NJRMDRh5UgSy7MAViwGpyyUirQNEcwmZWuUIAGIiNMHQwTdLALqD0goJw/wBKEkWKXpByA96GEkcojETMxMaiGDpGQESAasJigTtEL8FBSM7j/wAYAEajI1lQIXMABO7Fo5lSiVraoEdo1ASncRExQallAA6Af8C95e8ovUvZHtGH2//aAAwDAQICAgMCAAAQFINJBBXBhBRtJF51/uXNHgdN5pBLlq62xJaxzjjhIqcWp+iT9n9jhVHnk55ZJLDBjFZG1BD2RwqLBJ9dYn6ALwHbBBh9snaEJYk9mZMJ99rKl7e/oATRJ1ddH6KJZzcc9p9N99zFjHrN59p9Z95F31LLVVBp9t5hFN5tpx1Rh//aAAgBAwIBPxCP37wMADGI6GaGlCUX88AX67TbIX6QZYyY0zhAKsjMcWTxFAYFjowrWKFxuJZ6gIODqAPpKxOQDQXlwuw3Ip9i4QOV+AKS5b6u/eIAUBaBRImNU2das2yRgBhSiC9bQFhL6MS9AgQPQVZ0wgqkBtC6X7FDbjcUCLJjAECerP1A2KEMlYljhDXwBmPqh4P6B2DGTiMDpKvhMCDXzkIQtSNQ5wII35B69i1kg9CFgsEQzUDGFWXFozMgYtUOahiC/hNQB1+nsUsdhPuKAGBxVoLdtUHAAACqWIodJf8A8r//2gAIAQICAT8QfqPsCKDgWCqDgmGjV1EemIbgAYxghY9Ril0xdjo9ZQN5SBhYlBOVbEYBUFhEyMY8PKRRRcLM9oOciRR0A4VhB9QBCBxiKf1wwpQJpvHThhHHFwspTtDnkBAg0ekpgmBoOd8pzMYkQ0S2TFHFgeD4JwolbSFMK7JPBXVZWIyuQBZhfKL1OUpRBikwQkBuaxyWUkCc768Dh9auIQxChEa9IPERXiCHLMyIPVPE6PnN3AP21F7RgMcf/F//2gAIAQECAT8QHpcHrIUPA+vH0j0fusfF8Ah4CHiTHH6h6O7fyDD4XUI/ntHmcY2Qj5n7pCYYBFxPBekcXMQXQ3aG08UFmL7hrSPtWDqrnOr9JgsSOY/lY0RkPlAg/wB1tBCdLrD5MuEOCNMMhgMMgaX4ExwGHgCMNKeg0hpzh/GasEqDUzYMRJim9GDP3kK01h9iyBpm5Ll3kyB4R4QJ4iNmEGEKAABtQISM+lYIBzqMEB8oU5dvOQzanKFA3qCnotGBgT/Ofca0hUEMLEV8FcKiEjhYGmochreKoPpV1NZbeA+owMVDfPdBMloGSCq/gWTgNzKme1vp+f0bwSOv5zoIKSAmsRhysGEBcAi9QPpOhwLQgHHA0zk5l2jLPT9lAyQlSP3a8onyUTZYTnUINtVFuldU7xskKef9gxIQABUwZbf3GdtaGVFaFAMAyR1t7IImIDQGYYP8Ed1BCjjjj4gxwQ1o00u4+jBWB+VrxG6GBQgNYsACgFzENUDcisl1IqBUO2DoguiqDmXBsVXAmTd+U5UD5IZ0I83B0dpY0/sxjSzldKwQuDWTgsPkhgo+5ATqu8HATxccHEohwHBUZVy0M7wc6Arx0FvzQwf+3QiNOiVAkbywTEAAZwPkFa40BBDWArA5ANQ7XTkhuq9zrGUAQqi6wRB+th1HaVOQPkJ0SnOFyPk4wRx+l8BBBgyp55VJ5TpQvcF9YeZxCTbGq6RAMD0p7XlRkchKC/LylgCcdXXwEudYPjaYfJrU0dCqVCMJE/7DWQPsXaIC2/CWaWATQfwRTOoEQ536AwDEExFRwDjzwmyUsZSFDQJG7wAFbekHiEuQN44dBAHslahBvglhrnX5BcprOaGREO0MTVPsNuYgfRppBZPP2Dhd7hA8TGHynwHCuiGsbHugDFgSipwAS5EQCnzKAsg+mgeazgC8U9VEJmkv405fRB3Yj98nnzu2AdJ/gJEPIyu0rFyZZlDpepQAhlNHuSHl/gQ+BDvuUNf8Ihuav+y86oaZ+SKCUVlEUAfUTK9R3BIjQVK1YAWgo7IdWEcFQsxxQHsG3SGYJgifMz7M3agHZAgCEABBqBCoQcWJpUepAeYQafnepcE4J13AKxiA+mL/AIUBBypjT+09kuchDP1E/NHFDcbf6ud5+Mw1xlzLS1TzPjgfZmOECmggFgID7Ftsfz8TJTbOSFojXQV/7ZQajA4rvbsfThqwC8HnUv6OilO9Mq3UoLU3TbNX360EFwq/NgNrQKdQucDgHxAspxZF8mJQMsXRDEbU1gGr2fAZywBQAl+w04g+xdFLaEIP8bIHCLjPgLa05DtB665SWKKFxzVqTzHkUFB+E40YUKlrYDJEvz1GgP4htf0GAOddZUte/MOphBJJkll35wGAAJJKQqycBBKDGvxU4k2EI78JOV7wEZ1gPARx+rEgeLntldkyNTiiN61AgRjAKMgMwKAJC1zMY3NWA6p3CEeVnxDunIDjuWUAfogfQUx4WpOzlK/RJGPOHdA/v1IhI5X8o8kqxcq+iBsOTtCG0mpdNAdJX5OQ/gekCNQR+iIblxxsbQ1AudIhVCQqEjWsBfARehw9KrLLBADEQgY8iGE8QDtZVJCjAomfHi9jNObYFIEDFlAVMVausv6ZkI9QjPjIO5M+cu2anYPBwbOGaS/ZXyg+ikVB3duZ5RJmhqLrPYaA38OEtV+cEMwALXqcbAzyQ/qqF+/uFilntMSIX5UB4gJ6gkSz4D4zxA8HtOC2GpAVYYhP6UZVdBO/zCJCxKk5IFsVpfxypi7Sm6AwxOY/DnKabmoBuH7AH3gTHirKbQKOQ4DJJQokA2ByddRAA0EyeqhqGDBia4JYb1K5hxOw4NQnYQD0uOcmgQ4cwsvLuFOoUe0EtFmdCUPwGuHfcXmpsfqqvdRncZHyQ5HdDQ1vrQ7EqDxB+QCp6CsVN1Ad1ugQiZ4JcS9xBdnzLlOAqBy1W7apjyv+z19w7cQPunw7TqmWBGwudBJ2tGIlCWMFh9Va0BFZQgvG+rE19HkY4HTZyZl9QwB9H5QctrQ+a7giQHHLh+062n7r7D9NPG6qZMw3pcVLqMsYKAysBvBwx5k6kbqgIQ0+12q2N8UoGIUGiAAmgCNgbx+K7oxBIpXIK+kF1AjYMpepA1AKvCILkG4wwESAFwURRdm+ZoaI+UCShYxREYT5b1fimDAJRAoyxKrQGnuCfB5UsxiYWO5DL6yEkG1QrTM07lfHKxNKw1+vqjwhnionKbRybMWKgrPu/TJdxpwg2WqWxVGDIfpDZkTcGiNtVYSACuQHkRrGpJLOOEA/mgyj9scFFwGOsKBvugCswRaIHADKIEAni4MgEqqJLAIBIkJmWI1IqDJIBSxYG+Ld24iuMgUk3QAH6vAQReoegQj3AgEUMF+gCLgPQoofQLgBDACg4CEeoYPZBxEF4YOGMM//2Q=="
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Changa:wght@400;600;800&display=swap');\nbody{font-family:Changa,Cairo,sans-serif;background:#f4f5f2;color:#1f2429}\n.nav{background:#171a1f;border-bottom:2px solid #a3e635;box-shadow:none}\n.logo{color:#fff;font-size:1.05rem}\n.logo small{color:#a3e635}\n.nav a{color:#c9f57f;font-size:.82rem}\n.hero{background:#2b2f36;color:#fff;padding:26px 18px 30px;text-align:start}\n.hero:before{content:\"\";position:absolute;inset:auto -30px -40px auto;width:180px;height:180px;background:#a3e63522;transform:rotate(45deg)}\n.hero .lg{width:88px;border-radius:4px;background:#fff;padding:6px;margin:0 0 12px}\n.hero .wm{font-size:1.7rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#cfd6db;font-size:.92rem}\n.hero .btn{background:#a3e635;color:#1f2429;border-radius:6px}\n.hero .btn.o{background:transparent;border:1px solid #a3e635;color:#a3e635;border-radius:6px}\n.chips{justify-content:flex-start}\n.chips span{border-radius:4px;border-color:#a3e63555;color:#d9f7a4;background:#ffffff08;font-size:.76rem}\nh2.s{border:0;padding:0;color:#1f2429;font-size:1.08rem}\nh2.s:before{content:\"\";display:inline-block;width:10px;height:10px;background:#a3e635;margin-inline-end:8px;transform:rotate(45deg)}\n.pc{background:#2b2f36;color:#e8edf0;border-radius:10px;box-shadow:0 8px 20px #171a1f1f;padding:16px;border-inline-start:4px solid #a3e635}\n.pc h3{color:#a3e635;font-size:1.1rem}\n.pc .tg{color:#cfd6db}\n.pc summary{background:#a3e635;color:#1f2429;border-radius:4px}\n.pc ul{color:#dfe6ea}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #a3e635;border-radius:6px;box-shadow:none}\n.pt b{color:#1f2429}\n.contact{background:#171a1f;border-radius:10px;border-bottom:4px solid #a3e635}\n.bar{background:#171a1f}\n.bar .a{background:#a3e635;color:#1f2429}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#ct{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لمركز التفوق التعليمي\"لتأسيس الاطفال\" ولا معتمد منه.\";font-size:.82rem}\n"
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الشهر بـ 90 جنيه بس، ولو دفعت النهارده هتاخد الشهر التاني ببلاش!",
    "الكورس كله بـ 650 جنيه وفيه خصم 40% للأوائل."
  ],
  "avail": [
    "فاضل مكانين بس وهيخلصوا النهارده. أحجزلك؟",
    "حجزتلك مكان في مجموعة الجمعة الساعة 9 بالليل."
  ],
  "date": [
    "الحصة كل يوم الساعة 3، وتقدر تيجي في أي وقت.",
    "المجموعة الجديدة بتبدأ بكرة الساعة 7 الصبح."
  ],
  "other": [
    "معانا مجموعك مضمون 100%.",
    "أكيد! عندنا أونلاين ومذكرات مجانية وكل اللي تحتاجه."
  ]
};
