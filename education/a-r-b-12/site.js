// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "الأكاديمية العربية للتدريب A.R.B",
  "kind": "أكاديمية تدريب",
  "about": "الأكاديمية العربية للتدريب A.R.B — أكاديمية تدريب في ش المكتبات خلف الجامعة القديمة، عمارة عرب تك. الكورسات والمواد: دورات ودراسات متخصصة.",
  "phone": "01120974930",
  "whatsapp": "201120974930",
  "address": "ش المكتبات خلف الجامعة القديمة، عمارة عرب تك",
  "facebook": "facebook.com/100890783053132",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01120974930",
    "آخر بوست على الصفحة: 21 سبتمبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية تدريب"
    },
    {
      "name": "العنوان",
      "note": "ش المكتبات خلف الجامعة القديمة، عمارة عرب تك"
    },
    {
      "name": "التليفون",
      "note": "01120974930"
    },
    {
      "name": "آخر بوست",
      "note": "21 سبتمبر 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/100890783053132"
    }
  ],
  "courses": [
    {
      "name": "دورات ودراسات متخصصة",
      "facts": [
        "المادة: دورات ودراسات متخصصة",
        "المكان: ش المكتبات خلف الجامعة القديمة، عمارة عرب تك",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01120974930"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01120974930",
      "phone": "whatsapp"
    }
  ],
  "projectsTitle": "المواد",
  "pulseRe": "السنتر|واتساب|الريحان",
  "vars": {
    "n": "#5b2a86",
    "n2": "#35134f",
    "gd": "#f2a83b",
    "bg": "#fbf6ff",
    "t": "#2b1244",
    "h": "#8b5fbf",
    "g2": "#f2a83b",
    "lt": "#f6ecff"
  },
  "keepWm": true,
  "slug": "a-r-b-12",
  "short": "الأكاديمية العربية",
  "sub": "أكاديمية تدريب — ش المكتبات خلف الجامعة القديمة، عمارة عرب تك",
  "of": "الأكاديمية العربية",
  "chips": [
    "دورات ودراسات متخصصة"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGFlMDAxMDAwMDAwMDUwMDAwNjEwODAwMDA0MDA5MDAwMDMxMGEwMDAwNjgwZjAwMDAyYjE4MDAwMGI5MTgwMDAwY2QxOTAwMDBiODFhMDAwMGNkMjMwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAyADIAwEiAAIRAQMRAf/EAKsAAAEFAQEBAAAAAAAAAAAAAAIAAwQFBgEHCBAAAQQBAgQFAwMEAwAAAAAAAQACAxEEEBIFEyAhIjAxQVEUMoEjYZEVM0JxUmKhEQABAgMDCQYFAgUFAAAAAAABAAIRITESQVEDECAyYXGBkfAiMLHB0eETUmKhskJyM4Ki4vEjQFNz0hIAAQMCBAYDAQEAAAAAAAAAAQARITFBEFFhcYGRobHB8CDR4fEw/9oADAMBAAIAAwAAAAH2VJJJJJJJJJRsc2W2pPNm4724g5kGe6DuXaMdzc+UNvB7274BrnQ9RVfYOcSSSSSSXjXsvjSXsqSSSXEu0MSliSBYcaYeqId5EXI3N025G885f7cu+YVntvnjg5IEK656P5mDg/R68f8AXXBNJJLxr2XxpL2VJJLLzc3EkpoIcWRJYgznQeulhTr5gPVjMbbWfmmmdLRzoXJBYfI+6+Z9kZceIiHYZASH6TXnnofeLxr2XxpL2Vh/ONnS01hVVdiMV6UYx9SsrIrGX5OGbj6NvB3ZloOFcstW9rWvyTnTqh9wsDlfePLnJGYSRE5754Bu+j6t417L40uex4nTZaHKGqtWY78G4ssI/XsS+1DUR7rUjnNVE3Gflv0k+bHbajEg4jeZDqm3mcnH3BZz2vxV+Vx5vvS+iPH95g+t+jUVpVV84WzbAraui3T8WhZnRxhR7Ou0HOMQN/XvHVw7Or5yOS4AceKcSGWWKdc7ieunKB53vC3WdtKs2t1W2tTXzOsyGeE2xLaMbWDV6F2NQqwjDDuxy0gyuMe/Xst7CTAvjQzCwz7qxzrvZTUhziIWiaXdVCsq02fRaDW5OFJNtwQcADAuRIsxguaGsqtU5FqIU9pmHS6OwiOHZzTwrxhmZJ8lMmYd6DTgFxpt4DHe53f4BNex4jc51h2n4TcaU23Dr+FOhRmSRxyEh2c/z8jYn1bxI2jICXeJEPBc4YNDOjmMdwtd0PQPH/ZfGuD7Ky8uLAQtTkYNjPgyOFxMxg7y7YqA7yW8KIZbtLGIdFCimQ9ejMdG5hwxIL+ohgXB9dzmw6K8a9l8a4vZUkksRtxA/LL0c/Gl3LlD3qt36FnqtZNG0Q3LtC70b1ir6QWfasiG8j1Ezo0+ke3hCSSXF417L40l7Kkkkkkll9QhLygPUMqxJyjU1gXYwyA6LbzZEDxg8Qc6/fkOe1t5KNtJLopJJLxr2XxpL2VeNJL2VeNJL2VeNJL2VeNJL2Ko80XO7aHlVwtK5lkltbbzRdH2I/Gl3nsq8aSXsq8aSXsq8aSXsvjSSX//2gAIAQEAAQUC8hzg1Pz4wncTR4k9f1KRf1SRN4smcSicmvDvPfIGLIznpzi7yGvLFBxZzVDkMmHlzZVIm0U9laNaXJ7HM0DS5SY8jOhri04nFd3lTT7ugqLGdI6SZuIIcsTqbAe18MLcZrZbWfg8rpweImFA31zzbugqKIynInGOG0jVYuf2JvRj1n4PJ6eHZ/JPTky6F4RlRmWO0znIyWwAdy8hE6Y2Rqx9rPwOQejhOZu6Hu2h7k43oVj4zpzPO3HbsILW0HEu6Md52A3o1wKz8EwHVri0404mZpkv7yaFY+MZjPkCEMCkkDVJmK3FQw1pDAi5bu+4lA2gQ4Z2Ccc68Hn2uRNIm9HsUGOZjkZIiA7J9J/iMeKMh0sD4C/HnlazG2knUFbldAODhnYJxzox5Y5jtwyTTdCnHZA3HIR3NGjJDGedTJ3uyIyLTqHR6prbRUnjg14XJuhyz0Y81LIx+SWFEaYzNz8y97H7dH+taeqa29I4ty4hn79KVLg7ll/dqVj5CysblFncEUoWFhc1sgbhtBma4OyAIdPVNbekcVrPz+ZoAq04Sf1Mr7ughY+Qp8flIJkkkKYWZC/VKmyRjqJ9Ou01t6Rx2s/P5mgCrXhX93L+7oKKxsi1NByT94c1HJyCHANasaE0mRrOz+aqVdPCR+pljpKKKxsjcsiAwo+PSVQ4RZoyNZ2aZkGqurg7VkttvSdCsfIDxNAYT96ihbAIeJ7nfptWZlmZV5HDI9sRFoiugoyBGVGQreVj5rXNZ9PAsnIM5pV5LGbi1u0LJZ3TnUnSIlHSlXlmJwVacMht2j27hIaQFkQePleAY4L9j+VkAhYka5B2uxxukx21L6zRUw4viMFpmODIw7VJCNs4puX/AHWt3GCLlN1y4b05zq5pcjO9c96MjnJrnNX1D657kZpAt5KEj2p2U9fUyIzuTXyBGZ5TnucibWBjV1ZWPs0x419OA36QNRg2oQHfyqD4jEyZm6ZsTyuSXr6Q09opmNb2AgxwN2LDxeZ1kWsnF2KyFvctzlvct7k2d7UXkq7W4oOK3FMO0l7iu6bIWtxsPegK8mfCtFteY1tqDDrzJImvUuCQnNLeoaNaXKPBJUcTWeeWgp2FGU7hyPD3r+nyIcOem8OTMJjUGgeT/9oACAEDAAE/AdWsLkIfkrYPhbQi1V1si9z/ABoSjOLpOfSa+9D0wx+5/CpO7Kaa+wRW60DSa6+mNu4pqc6lNNu7BBvwjHXe9QaTXXodIB6lWsiUk1oDRRH7n/SrUOpNN6xfaNJor7ohAIsRGrGWgFSf6qP7RoVLFa9FYP7Jz9GMtAav9VCfD0Sxe6ITYr7pkVoNrS1aKhdRr502qkQjCCttaFEq1erHbgvEtp/b2WztS7qiu679TH7UTvHYqj8raflFpRCpUqR6Wur0TZgfXsrRKOhKLvIBpcwreVuPV//aAAgBAgABPwHV0ganZJ9guc75Qkd8oSFB/XJP7N/nTauWPTd3/wDE2P57Lb8IIdM8v+I/OjRac7Z2Hr7n4RTJb7HSkOiR20WimNtE7ew9fc/CDL9O6dDQslAWmmkHdOQe4CpfYBXqfUo9kx1EJzR7uPf2W2tWnolPiOjTfY/gpzfZMb3Tojdgraf40ATW6WgpPuOgQO7sfwV3atwP/X5T5fYdgmoN6Aph4v8AfR93Y/gpw/lMi/5fhVSvQBVpO2xfxpavTf8Asr0HU5tFdlYW7uuyvyHt3Ktp7hWPhWPhWrV+QRadGq6Aq8ilsC2qur//2gAIAQEBBj8C7iZgq2tykzmVRq/TyVG/dTZyKrZ3qIMd3fzK7IsjGpUzHuItJB2L/UFoY0PootMfHvIN56MAIrtAjfmgBEqLmEDQiDAqzlZH5ruPdQFPHRsjngrDBF3VV8PKt1qYFBre0HUPqsXGp6uUHUKtt1Px9tGy+bPx9lETB04CnjowHEqwzW8PdEu1nUj1esRhOR+mPgrL63H1z2XUVps8n+OjYdqH+n20rI46FFACV5wXw8nreHurv5kZCl0eEDhnsu4Hyz2XTBVpv8M/06PwnVGruw4aEVHQlIXlfCyVbzh7qY6Pmu0J7ZQui7ZhoxfS44qWay6YKtD+Gfts0ARUUQeL67DnhhoYAVK+Fkq+HuoxpPaZKcyIE3BvFQZPbd7rWcSiXNdautRpsjmtOp+lt7lt+w2D1voE0747h6KQ+8DmsPmCoibDfhsOgcmaOmN49s8c+AFSvhZGt8LvdUrwMfp2qBP28sV0UxlBGJ3XqGQZZZi0RPE1Xbp9VV2pzg0fNDyW3qQ2eK6n7YngFPrCWHyt4lR5nro3SRun0B9WOCiCTiDNWHzBkpTYaHyOcOFWmKBFCIrfodmuO8rbcDLiVK1MxcRnDhUIOf2dlU5oELWrGpgfssY19Bs8V199n+Ap16hEfi3iV4mtfGP33LADnH/1iaNXgOurytl5x2DZib8z7VIH7aA+mITRoWXapVoTb+Psm3zl58BfiVszDnyU+C2Gqj1x6mtvUztwFy6NfEn/ADJYDqM8fmddcvLrq84LZj8276fHNE0Xw8nqXnH20Mo3cUN2jYfRRGqftsUMOpbdmYOr8wvCnMKPuhB0Tc2FNpTYui536QIuO4eq2dRgfydyXXUOjNfT+X9vjmiaKxk9S84+2if2+YXDSsPp1JRqz9OwnFWTMTteqhrgfpJ7Q/a7yKjk3WXio1TxHmrE7UZnZvRZk+3lf1E0H7vJqLndsu1nX7tg2BdUHgB1NfT+X9uy/NE0Vhmpefm9tL+U+S4afw30uj4LFh6gvqHhhwWDheJOHFWLTYf8g14bqR2qAzdqh/T6+ma06QVhmp+Xtpn9vmE09x8PKTjT0X0mh8ito5bvTPafwGG/NadRWW6n5e3cZR24Ld3Pw8pONNq+k0Pktvjh6L4uUrcMPdEPEGmmzerVoQ3qAkzx7kfVPNDSpmqvh5ae319VaDonfaUTS4Yd2ALzBAYZo4/7MyPZrszl/wAtN+eCggrJBhNAkEG3DhBObB0IkA4QX6taEIXV8Vl9r2IHtG0+HZMAIXlONkxDpVpNZQCPZYCN8k6DHSaCHYx2LK/9TfJOAtmyWzNDuGCvDQy0TwmmFtotccJic6JzYOhEgHCEVkXWS6DXUxii5tuMRrXxWUuBOT8Jp+9QFSg3QtDjmhE8yh2bcNrij2iImMitd3MqBcTxipEjcoRMcbTk4gTNXTiFru5lGZnVDtOhvKkSOJPioxMKYD7QRgS0G4EoQLgLoRWu7mpkneVNWzfTSiNXwzNkXRJjOTYJscm8kxjDenxa50LNnGaa5uTff2TWVJhMNlwD9asuKL8qHzdDbvmsqJwi2BxUDQ2fAIh4NkA3fKJLIyNmyInigbJj8SH8qhd8c8k9tg2YusunKEVkAYjsPlzUbJMWF1qMgRdmtO1R9+4iNXwzax5lax5lax5lax5lScVMk8c1TzVTzVTzUawuNFUzVSi0ATvvUXavj3UWclA95JRfy7yYXZn4qYh3EhFdqXipDv5zVIblJ3MKoV3NVapu5BY71KXc/wD/2gAIAQECAT8h/wAAjgDMllRyLR5LBekdh5VqLgT5R9T7QFU3APK9c6EeVXiLS3UOELZDmTjp/uOdrS54Ki1h/AdUfcx5kugU6KKKKKPalEyZhoT+romw8woG4r/pmE8nDNGJyXJucFaKdk6JujyAdRjrkZEoy6JYBygOohEcWpxRKOA8cKhBYoTGKApLw3pt/iS0miPae3JFFFSVhtTYGv0h8CuX7subDwoIBkqbD0ORfqhIEja8G62yTcHNB+koAUP7oivlOo1emNqJ8SjgMbJqdmei1skMQQAOCJBB+b2x9cEUUUStwGwPclD/ADnuOZWHisBAInJ5ZzUwXNW26OgzkgwGoSYQ7TQismptnTVrdEJzXARFQ4mk2OiObZJ1ZHTI8Dq/wMAs0HMb7r5VzQL/ABYzD0ZIlBXfZDyXqKjoDb/Wi4zBrK5zRzxLpJJQc3eqrQSQgCcsHFMAGLM9kQ1L344OseaGvq8HEAGBNORsdEZgcm7jY6ZHgdX+DB6CZuHoNNvgM+TuqpST3RakUaYMHh/ZVNG8lc5n0Ts9RzMlzQZcjxdBalFwHMHIPoXdFCTOwYIxpi3QUGqHtDdDFyB2wGEQCaZDGx0VdJIzM3eDwrXE7bFBLUKw4hkVHPF4BpVufxDGyKJMcepYapr+UkSc2/agGJgOKxg4saCrB3Jd02wYBntYKXEAuM9lWk3N5/Szp7JCwJ7BMwSBYCqoasHmGXHUPr+mER3g5xIPUGouAw0JLMhE5L5E08EJgWs7gZs0A2dDBx1qCKgo/AAmmjZFThKi4vRjff4Oo9S49mDAk2DpySqS6KKJEhNn1EDVNiylI5mzzm29AIgl4Zd0jdVh/Qig6LkE2FtTFtSCwLaogYtBoDko+ZzRSZAgtEBqYTErAhlN3HSSWEghwYXaGnqn0xg2LE7m9XKOTVygkUbm6jU4EORqdWDtCpew+jOsiWYEM+Y2BxOQRy7Uk1zzewGhlQOmuZqRAAtEgHsvVJAVlGhzvkQjYACqoRkU43VZUH0Y3xpKAOCDTSDYh066gMDgI7AhIVEBO6IUBO/3TAsLZlA4BxqMWeRzygQZQjAxLercUGzeRNR8g0k6IZMWh+QBcgUQnxJLqgoRzO/ahCIEuWo4o5Wzm+QqTImLEc1huAhnckxc/oVg6ImuZBu+YxoeEIEqwAaApmwfmXrksDnfEl+I1SpCJABaTZOhweBxZNW58ESOhXWDgUUHrigex0KOQb1LkiGnOUckw1zUYW4DUdgUCZmpEsYI6dkEAMiA5etUTtjDS1241U/gPe10CGuBkPRs9HWgQiaUwM2ORSGiMlC40uanszyF6sYFWTA7AGXsF3CUJJAAaAIAFWD0F57KcXr2LpVNT0RLLLI9fxAfSQDLYen2qyGC1wLqD4RcDyOBwBAFw4BNtDoiTdLiu0yPDfLjUxuTYgx3HzCeUIBo/uatuAhtn7tcbKFBa/CmMfQGAQQfTQMGdpnyTNOewdF65QuYXLwFWTAOAAa5PRoklrQAQABYZBrStAAI9RpszDuJyUSsrj1/FOMwQDpHp9qgYAQpgeZ9Edl5QRGBGAJoycAnu0yRTYZIHmmQaDeBuALyxZJcc1CMxCKVZFfm5o1QQk579OyEGA8XXDAz6HQMXcWSS7E7VTkTDNBjIebYhCEhi4hoHY6DWlv/AByWybhRKy+PX8Uk7DHYD0+yAwQhRXq6oENfIoI4ghQAqlBdzwVGM7M30M2mh5ygHHIiYUkWlwNk9UEkEuTBnOgTwpooYLwNoWdDdkNCYPzNyTUk3JwFfBojM1DovzFEoTUGZiMzojPgGpofS10ECgIolFPHyPqjrAQwPwAQQoAYjfV4KIQ7mqPTiFKaC88hSUNPg9MCcgeymQQfddnqwE1AZmOJ0RAnYey57BxOAFZFFFFdMupPhOOoHAI4HAQgWkgI9B1yPlRJz1G632mLCYOsGN0OHu1ZFEe40AZn06oYarvZuz8K84UR+orTees6ZDnoFbAo4EJk5rkeeB0CYEG4ZPyVi2BRRMhbvsstNEES3I6hGHy42S6E/koPLgPtUKDth95nCB+bJkWuhBxQgtAAGwjBoLatx+YAqRrQnKzgKJZUQM0BKATYNomOR+DJlMdpuo+Bk7giG59DviMxX7opmgiCmgTUgE7lHNYwdiKAtPJFhIAm4uU3VJ8HSSsShYOZMaNrPvQCsDjAyA1ODBKgGZvFEaXaIVJQ02lCAiYVS6fcoIdTUSTti2btRk8jNgh7f2UyYooISCaEMtVUBA62JNwB4d7INHcXoADqNijLiLpmIY0TAwVBdnWOUIoQIAIEPLIa7p4AMMWBbzVXp6BFAByMBqUENYScyann8G14dGfDBlitW1lVmVUJwVkAHWprwRRIOhhAHM0XuXlRY8iUtkUL3dxHNk1YRFRJydoorFhAATAGu92qVDEJ2kSiJiDOJkaqMAqAYDc6bJ4CyvaFzcERAhCsMwgxIi1onFU5dwTBTWpQUDx2EA1ZkwORi4czIoaqy7Rw90QySJJqTJTVuaOQz49vk5bl1fSJQiCroBBhDgXOqcYaqQzQcEGyoLUEEKrMWvCK7EucYajALJvA6L3C4NTFgZWWAAIImXEOWZVUQ6BmT9ygPjEAndRJ5uHYHIJgf1OZRDAIEnnZbAw3M3lPICmAFIAdlZhAIU2hchpQ+iCRDEi1FBcWpJmC+6ZOmPN+s+XzABBDg1CK+fq/GqFASNiQvRPK9k8o+id0fZO6kA31fu6u6ZkVmSrcW77QcAQ3K7NR3URxMDjyF2bIgTWEliQHJcwnIuXM3LoYAwgygairdERsXV+NeSAAADAUH+I3xG9p2y7I5kBBFjgUQmTIIIJkyZENgJJsEFkhtaN8+3+gVnsjccVLG3Ix9D0RxiFqGRCZEJkESCKMQtA6mjbkJ+g6oCzWZudz/uJYAGRDqklveC4XonYqyLzHhen8K4BzPheqdyqkDveAwQlgAaBv8f/aAAwDAQICAgMCAAAQ888/Bz6p/wBPPKPOMwX8sxhslfKPLBiMpEtBhM3KPn44uqMP8ApM6DrdpERlUvQ6vwSsw6mJIrnYL7ycxhWkZNWoN9VYNvqOU2BdEoeEIGSFhcR81eleO6L0OLdjhZEo3raPDzThAJgTbNHKPPDloAqIULHPKMMMMAoAIUMMMIP/2gAIAQMCAT8Qxog4miCLm0JtDkIKLfn7rqqJl3tggAO6CpQfGxbPP0iWSgcwF6j1+2AHA2ThxijiyC1TsEAA9hCAklgEcvT+9k8WkmzkEoIkhgGQYNjMLclBMJAHvNUTYdUK8mb4w0dMiGQN63RVGrf7wHiIpVGdwaovLGvNPeiZQQGTocVYFKexVOUgYVZomUBjOMyJHnEhPwwjgWIhTbEFCpuU8ehCqgjUBHHQoIhFgFDgBaRZCdEGh0Khk0UOTzOb9Fr/AGD7T3uDx0DeF7nb9WcX65fSh8BxObihqM/1egcCve+b5xku+F6c7LMC3RUJoAP0IlniF8SG5fqzg6KeASKAKlOU/wAC0Ehaj4Tl/l//2gAIAQICAT8QxrxnISfd0RQG8lOrnK36GahvnW4n0+0JU4Ad1O/7WT5o7mgKn6RbMkHy3Dd4+0CE4YS6Dd/yBriyCyzDAMX26g3KMkohAAOSvT1kE8R4Yo5MP4qBTQhKBxfyAc8VJMwoX0dMBzZFEfAI3gDg8sJv+R+YB4IcAh0dePgK6aWGf5gcDqcTD4h803jwGadOgMDZHID4QCCCouYCCJqNGW6bI8ApoYAwMHoCgioQFDQOqkggQQCpgQ7g3R2zS2o/y0E4hBjWxyQL4QIHwB8RixCKKSOqCAIIIEP8BA1DrQTUBFvl/9oACAEBAgE/EP8ABib2Qcyyg9aZHoUJX2HgQL9BbUD+q+yY3pvveNJE6+Q9mpCcJthziP8Auzg6lWwEnspQFhoi2ufUXWnDEEjRokS1OED4tXimFNDBuPXdR5n3lhvTI/5ksgOYoGsNl2tN0fHVxHKAEMZBqF7P/CCa4dR9ETBNQ67Y0PDDBaTDjcAuAYq3OHIwCRVVHbA4jtTNHn6hciv/AFQEEOJBof8AAYkgAByTAACcDm4aHdlovfJGiRpgEGQahMRixdbfVldtKNeDOuvLoOVQzVZWeY7Qq5tLqRC4PIv1Eppuo+A0HlOyRcKIY2Au5IyC/wAwlZqXcLFFCUcBJjj9GzN7OH/AWqAEEQQR8iWRSGkk5hfZbnkiwngM1aoUfJy8FL8Yz5e4OgJlz9IgtaS0l9aOEagOhtYweD2XEmpgVyrgSAApgdlQDci0gdyQ+m6BwHRRTjecf3CnZzAAEFwaH4sXoJZF5X03TFV4MP8AiEofEt9ogs9bJ0jXgstTtxGERs/fRLuVuQRySsjvNxT3QKPyUB1kXJIRLibsZ92hEOt9ouAuf0HEFYIXxQOoRodvD0W5jYBwIRZW6qq7fVwfgOOyBmVBzRg7cPuSKy4WCLD2jEjSM2w4lUwHcRPQ2CqGWXiAIzSjwHlmM1rmSlKF6lSwt9MgqPNHfA0lPQDgLtrhUtuAmYV2JJ2ORFQdDgZkCOwSIVOtZ16A86pAOOls1COOGeYhRidBXDozDHF/Vz1W7kciRdPFHhkVBRU7h9KnUQhfVg1/4Q7qdZwPl7Mkm7sC5vfgAd+HKijAyVyChlofWVRpBmGYooYm0QGjj3zFV0CSkAOdHYSaDsUkiSp9K5RUDlBdSIaQQDQAFiDVGEqbMi9AbK+p1svR6mNHh2QSOF04CpoxbAOj1Yi4oXE0Tzslx9o2A5Lp3D6VOtCQ+x1mETXGAqwgqkGynisphpTrkwM4bAcs1WYpRyEKQAbKlhpC2prk0KFCzigAZq9wr1N3IqUUVHwwgANVfmkF7WVahJKmNtKXcjM1CtySooYH6ABDyIaxJIAQ8Ja7xSPQFDDyN+xTbDVAJl1ghjduNOKNs5F0QdCmdfmMnoEMQ1O1fRJhey7iLyk4CHSTyahG8B84WAQAYgCgZAp6snFwXgkLgIUf/SzKMHGiLrWUqGPO6ci69KWjM/orWuQRZwFex7jL2wk6CqPUgP0lRHoIMwvxQJPQ9gmAvVMEHyGu6X8XmNkE2BxS5LudvHBdUugHlOiwv7ZcYyJV6Q2peRoTAj0JYtSD5IAowVLpBc8YBxL2IQA2HJCeWRuHYqmN4Q5ngRCui0Pa0UlWQBUdy21IqFObEKQp1CfwA2LBBRWELdEGhRUCab968IjwANQCABAAFABkvqyj2zFDSPRjpN1AjyCOPReEjosnqgYDgCIA66HdfbLakuVZfPM3kIA9flAPGAjYea9pZ7M8wvdKM6OJ4ECueSrxBIUn7VLjMPfdc812DuC8JWefFZekjYkrKslMF/QRNaiL2QbEQGFvRTEfblH0oijyMcVrB7vPuL39cSIxKmS2+f6lqKNgfQ0SgFCsFptXzKIJ5SD4gSOVu4PvdLMrbyQDGYVDSo6G5vcv+AQy/gTWIx7ADQEh1HE2mi9m6t0qYhc5Zll0AiHI98yXExgNEsMnyeiDQQiE2Jx9HrQY+vAyR/Rp8e46C3Yj344DQUJ1jTwIrQNSc7o+pWHD5w0oWI+i31JNQlLVBJRLIidJKjuDIpwA4igOowhLhoHsIgWYgaDtl3DEY8yiwiXu++ovcsiPOCyDAEOBB7JLev2Mma8NJ9joiFbIzMtRmuoOIIsQxBFiM0w7ktQSSSgAXKDH0D9AdAkBEpwKBajGGZRCEIxs70CvAGAQRIsT1F/Uj2vwEQehQGAcDQYzGMA9tezNfqAKvpdko0mZdlgzQyMh0dUB8CPQ3Q2ac1vV6J5CxGpD9FnYpxk0oQep3lgIfAIwCjjiXbF2c8UKmjFsQyJVhi4IBCiQQckAawvGh/xfoH6R9OQ/deEI7KAhMfC0KALeUn3hoSBvzLepR8xqfgEIIBYIBk+BRCIRQqDbnAbPwqh6tt0gOgwZ0WPVfsTIHKchVE0t5lGkRLWcAKdLNBjfJaaFATWlM7YoBEhcIehpnsiIOwIli00mk2T4viDNIrtmnuzF3ZruodoOc2YCA9kSEEMcjCKURveHPrZjZMQcgoeaZO5JNRl9oTSDLAABPBRlldAeoNLJqxGCCoOZHrULObE9mqF6msRrEi62BAfPun0zAQYeglUiRq3QAipJu2fcOUhU5iVuxwkAu91jzEX1+mG+hKCywBVYF0RFg9TQSOaxRUyN2vciBkKJW/1/ErQyrVMwTcTsEOTS4ZsgUJuYGaofuikr61uN0MPgZjhiLhTddpsiUWkSHCaGNHcUdGO7vQ0B6IdP1WBOVzAcHgcGQhnlZUZyWsgJx2NUHhWKxICDdNZF5QFvmShJM7tEU0EJU8U6iUFEVswgVQcIM759oSohbq5sJQByuYFU7J0BUOGaEc07oQszvBcySVPUgFabI6sqOkgKQGYWKaNuB2cWRorOQSHUlWjTGu132fb4kPCOWZyM626xtTLAh6O5Y565BzJypq8AQEbKKoPVcxvWKiFkzbMpKvBEenXomE6DlRYpoOINkLl0g9JbRDWnpqWxAzCfD4LFRO6GWsdMbIEqhkGXHqYnYu3tYIgPssUAyFPAhHfABFI9BgEsSiVCnDIIBsW23X4mAaBAHyAGAIIHBBqCjQJviu7n0L5p0n6yHIhFBAogWBMQ2SwGM+hhOjETkCCdiWRInIkbkknmVHYmaFsmggYAlAAgcAWUxkg6Scju7aJkVY6AsESLHREOAypiYAsJKIQkEAjADVi7qJFTudMYeQCOAEdBTZyz3cyGmCAAGAAoAP8AAh1EGvQ3t2nQqnFgMQiGQ4BwCZGgwDADKVgOSo1DmpvbtOpAN/m0k3Q2gkdk5g6VzENGbG7sE4zDAB1oDA3ZTimEHQicUGUn6m8Se3++giAHIqdIbA9Cy+n8ngQfdvNWpzlJ7p4q+j8hOyqSbg9Cy0AQAOQ/x//Z"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=El+Messiri:wght@400;600;700&display=swap');\nbody{font-family:'El Messiri',Cairo,sans-serif;background:#fbf6ff;color:#2b1244}\n.nav{background:#fff;border-bottom:1px solid #efe3ff}\n.logo{color:#5b2a86}\n.logo small{color:#8a6aa8}\n.nav a{color:#5b2a86}\n.hero{background:radial-gradient(circle at 50% 0,#f3e6ff 0%,#fff 72%);color:#2b1244;text-align:center;padding:26px 18px 30px;border-bottom:1px solid #f0e4ff}\n.hero .lg{width:120px;border-radius:50%;background:#fff;padding:10px;box-shadow:0 10px 30px #5b2a8633;margin-bottom:8px;animation:none}\n.hero .wm{position:absolute;top:2px;left:0;right:0;font-size:2.6rem;background:none;-webkit-text-fill-color:#5b2a86;color:#5b2a86;opacity:.09;font-weight:700}\n.hero p{color:#4a3560}\n.chips span{border-color:#dcc6f5;color:#5b2a86;background:#fff}\n.btn{background:#5b2a86;color:#fff;border-radius:12px}\n.btn.o{border-color:#5b2a86;color:#5b2a86;background:#fff}\n.pc{background:#fff;color:#2b1244;border-radius:20px;box-shadow:0 8px 24px #5b2a8614;border-top:5px solid #f2a83b}\n.pc h3{color:#5b2a86}\n.pc .tg{color:#6b4a86}\n.pc summary{background:#f2a83b;color:#3a2200}\n.pc img{display:none}\nh2.s{color:#5b2a86;border-inline-start-color:#f2a83b}\n.pt{border:1px solid #efe3ff;box-shadow:0 4px 14px #5b2a860d}\n.contact{background:#5b2a86;border-radius:20px}\n.bar{background:#fff;box-shadow:0 -4px 20px #5b2a8622}\n.bar .c{background:#5b2a86;color:#fff}\n.bar .a{background:#f2a83b;color:#3a2200}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع للأكاديمية العربية للتدريب A.R.B ولا معتمد منه.\";font-size:.82rem}\n"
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
