// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "AlSafwa Center/Tahta - مركز الصفوة",
  "kind": "سنتر",
  "about": "AlSafwa Center/Tahta - مركز الصفوة — سنتر في طهطا. الكورسات والمواد: مواد المراحل (كيمياء وغيرها) + دورات تدريب وتنمية موارد بشرية.",
  "phone": "01558322835",
  "whatsapp": "201558322835",
  "address": "طهطا",
  "facebook": "facebook.com/199541716584285",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01558322835",
    "آخر بوست على الصفحة: 12/09/2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر"
    },
    {
      "name": "العنوان",
      "note": "طهطا"
    },
    {
      "name": "التليفون",
      "note": "01558322835"
    },
    {
      "name": "آخر بوست",
      "note": "12/09/2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/199541716584285"
    }
  ],
  "courses": [
    {
      "name": "مواد المراحل (كيمياء وغيرها) + دورات تدريب وتنمية موارد بشرية",
      "facts": [
        "المادة: مواد المراحل (كيمياء وغيرها) + دورات تدريب وتنمية موارد بشرية",
        "المكان: طهطا",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01558322835"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01558322835",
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
  "slug": "alsafwa-center-tah-48",
  "short": "AlSafwa Center/Tahta",
  "sub": "سنتر — طهطا",
  "of": "AlSafwa Center/Tahta",
  "chips": [
    "مواد المراحل (كيمياء"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGFiNjAxMDAwMDM3MDQwMDAwZGIwNjAwMDAyMTA5MDAwMDIxMGIwMDAwNGMwZjAwMDA3YjE1MDAwMDA4MTYwMDAwZDkxNzAwMDAxZDE5MDAwMGUzMWYwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAyADIAwEiAAIRAQMRAf/EAIEAAQACAwEBAAAAAAAAAAAAAAABBQMEBgIHEAABAgMDBQ8DAwMEAwAAAAABAAIDESEEEjEiQVFhcQUQEyAwMlKBkaGxwdHh8BRCYiNAchUzYIKSwvEGorIRAAEDAgQGAgMBAQAAAAAAAAEAESExQVFhcYEQkaGxwfAg0TDh8UBQ/9oADAMBAAIAAwAAAAG+G5QISIkIkISAIkISAImBMSAKG+oS+AAAAAbG5iyVa4x+fdW2dXLikevIAAChvqEvokJjyeiCWW01NvHm4ymr7nrdDX9zsPWhtelr0Pz/AFcfn6LU0/Y5q6lnLitKg8+vXkCKK+oS+BCSXvxvaW5Pz/O0OhudCvstpq+/ZkyRh9esGvZ6uTxmz0+Wk8+Pqml8x+ta2poSX3OkShQ31CXxBIM9J1HzOg6beJ29n3l0r/3Grqb1ZsVOPPVWWCy9x5pcN16p8OWMeDv+Jw+dD7Nr2dZn58LKuUN7RF8Bmw72HNXcldcrUdPZ7dfh2vdxO/YbdDzdnmrtml5nqOU7Kg+jYdDqdrm9ziae74O41dyZrrXU+v73L9jjp9BE3NEob6hL4EbGCqw7FdWK2s6ax8YJyb2xf85sS6SnseRt/nsdvzHS8t9g88T03F+dPBOTHYTm962D3T9r3fzXrFPai1oFDfUJfEE4cyPXL8/9D+fU/TvGPYy7rPpbjateTzYdqovuh4C5qOz7P5V9U4DT0KzH6z22LFkja903S9JOb3ThY1ChvaIvgImDPzd90NZb/F8e3M2VXkxYY2s+9mjO1/ORs4dz1S69RYY9jFYZ9SOp577Jh1KTFE2vOhkxKG+oS+BCQ2NdHrqPiX0y8p7v4Hu9p87y7nrHZ4Jy6sb2J71LRozhz7vWd5g8ZefjBu0cSbmmAob6hL4gkESAhO/vUbQ3vFNf+9fe5TY6SI9at/UY/evvaUN+uInNhRIAUN7RF8BASAQTASCYQASAQJiQBQ31CXyhF8oRfRRC+UIvlCL6KIXyhF7NCL5Qi+UIvlCL2aEX1CH/2gAIAQEAAQUC/wAVbDcULM5fSuX0zkYbh+zZZ5p0aFBT910bfaCvqrSv6hHambrpsaFGT7PLl2tmptgiLbXxUIQcjCa2M9sMKK6GwBzeCg2d7muhXVCtr4Km2MHNu8oBNPitgtiRDEPAQ4Y+rmjAL0IEIK5DanshvTrMjaJmLZbyhRDDUOK2M0iXJiiiROGcy1RICkY6vSG9aTI716gaIZtVr4VWO1cA45Q5FoVuiKRkGByLppjC9PhXUzKNrOVhvxLTdURoVwy3LtF4OHI80X75DyQ471lNIz1Yqm0GboxylGi7zHST3OaIUQw3c8cdgmd0n3YcJl5Q6JtnJX0z0IMRGyPcqMbEq8weFY6xkr+llf0oq0WQQQ+rY8LgzuXEvwniR40AZW6pyl9jXFqhWq8iUSopoKxIeAV6StW6UkZuLeYtxXKPzuMyKIS3ReHvF24XU3oMWaKjOVnqmp9oDVGtboqDZbzXSBucHuS8Mc+M2Lx7U2bIwyFm3mGpKtL1Z2yTVuky8wb+ZWUfp2USZxniYisnBhxgxMrvtxiOkG/qOhxQmotvtG++gjxeEMBkoLBIcdrU39B7oZgF43oNVaYs0Kq5dUG0yTCrYy5FUNt4jLc5vCvczkWrdOzoRL7GOuqJNpe/gwyCJMaA4Nc9rYjLrXhitxERjWlycZqMOBbuVZqO5JkogttkNncLlpVYSMNQr1wwy5srxbDTxca1hKdEo6UEWOyOtT3gQ28lDeWGI1loZbbA6zlj2r6Z6L1kqTVkLhQF9M8rhBDVjsL7SYbGWdkR988mx5ahEDxadxw5RIb4J+qvKI+GQ2HAV9gc60i4xkSObNuOAi8MD3l3LiKuEDhE3Os70dxWr+iobitUPc6zsV8NBi/s5q+VfV8qf+Lf/9oACAEDAAE/Af2QhOODT2L6d/QKLSMRLkbPZHRtTdPooNkYzATOn39FLR4TUvktck+GDS7P5oUbc4GsPs+YeCc0tMiJEcax2Xhnfi3nHy60yXNaJSwGClP5Ts+BCDNWaUVt4aXdxIRYRrXX80K12XhhMc9vfq9ONAh8FDa3Oau2n5JMZNW6KbPBiRGtmWyloqZTOoKxbsPdCjuiyNxs2uAlU0aO1bht/Qhzzz8SuAmokG6nUM1ulBuPvDB9evP68SA289g0kI1KfDiEfpODXfkJtPmPlFaN27VZyYcaBD62uIcP90iFGtbo8hJrGznchtutnp1natybLKzQwaUB805zm0vdw9EXudhXSaSUULdIThtOg+PEsv8Ach7Qs6gLdOwNtUB4IymAuYc4cPI4FWKzmNEYwfce7P3JsK4xrRmCYzhS4HJDcRnPsogDRIUUbOt0f7e0jiNddIOivYg+YDhWis8Satdp4KBGdoaQNrqDvK/8c3PufrOH8dQ9/BXjIEkGecJxuPnmdTrUeInxJmXat04nNb1+XrxbBH+w5sNnsgbtc2dOaLQGBxyQb0ukRhPUNGlPtsRl9jALom3m9+OPdqRtMcMbCE2htMDPGYys0sKFNiOdDbfdNxrhKWrao8YmgTnBgJJ1lRYnCOLtPFBlUZlZbUIlMHaNOxbDdKbHeMy+qccAnPc7EyRIaCcBnJVqtPCGQ5vjyELdBzaO/UGvHtTd0IZxvt7wjboXSeepP3SH2Mnrf6e6ix3RKuM9WYdX7/8A/9oACAECAAE/Af2TozW4uA619SzphBwOBns5G02tsKnOd0fVExY3ON0aPb1QszdZ619OzR3lfTyqx5afmdQ7a6GbsUU6XzHxTXBwmDMHjW21cA2lXuo0efUoMCWU+rjXTLfeJU3nAOoVCjGyPkTOG/8A9fmfjN/XjPiHBlG+XqifmpQ23nAKJZxNss5wVpOXL5gFeU86iw+FaQc/N8luZGvw7pxh06s3pxLQ66x50NKsjZQ9pPomkfdVNs7HVDimMlr1mq3TiEG83EOp2SUXdSMDISP+lWEWl8nRnBjehdF47dA703wVjyY8QdIe/rxLQ2bHjUoIyANBPjvQYlxw14p7roJ0K3Vl29vsrHChyD2tyqznUiSCkrM2cZx0eg4hEwRpUIVew6f+0RJQ23nNGtWmMObmGOv2VoZfmRirA6Tnwz/IdVD5IKQxOZWETvO0+dfTi2yHdIiDr+a/FAh4Qdcnpwn8zqFAYQ0viSJOY16xdo2VSZ0wXBwCXPJFZOugiQ6QuzvVqajRnUezs4W8ylwyBxvjA9uI0JozqM68bgz/AD5qUKHcaBxSJ0OdRYbrOZ85h7tqbEDxpVwaZLg/y8EAAnx55LMp2pWWzcHV1XHu5CLue01YTDP44diNntDcCx+2hXB2g/awdaFhe7+5FpoZ6+ygwGwqNEtec9f7/wD/2gAIAQEABj8C/wAVoFmWIWZYfs603sht7v8AZUbL/aPVZu32VR3t9lltl3e29Sv7CayKN6Wb3Qc685gcL79A2eckYJnD6LgaG9zZg9lE2bhO8GvBiGbZYyl9pTLhF685rgDOYnklR3YxRQTzNMqjvUM5OVNoHSlM3neCBkYU8DmPkpPq3Tm9lMctPQmviteIJ0Zxpmi9/wCozFjsm6WyldkfuV2C0updvOrebrGrMpxYk5CUsZDwXNJ2lDIHaVVpGwoBr5gGYa/55pzYg4N0STL32Mh55JhhADot+5w6TjgArzMM7PRT5TxV77RzR/y9EQHi6BRrqjYr78iHOjW4T1DTrUm5I+Y77d+RqNB+UQfIxGD7ZyLfaaBldfUGWF3MJal+Bx9V4cmIQz1fszDrU5UU3YD5LeosZoIfyUtG/k/NSvNwObonR6K9KiMI4irdmcclXNUovOLzP07lczT71IYD5PedvPdmGCbtKB6Q3pDerzTQ/NS4M4Aprh9pUxnqOQCI6cm9vsjWUhNE6KdZ9pqYLSsO9YSWU6Q71JtAE1NrItK54XPHYVzx2FViCeYSMymu/wBJ6sO7wUr16iA6NEeP1KGNp7vfeGtx7lMGSkaHuPEOpDfuw6nToU3GZT9V0+XnvPGzkJuwTHDAh3kvymmjRPvO/I47+3e81IUHed9+tv8AyBQx4SddEsyeTgAFNvH6woR0Fw8+KN7bvtd0T48Q70U6S0LrPHKd+JDvVGYnMSRHynFnmClvOZ0hxAOvtw7lO7dom/kS7yCHISzGh605rs02nYfk0K6CpjmuqPMdW/dHWrrf+96Tu3eOh2V2++9XmirtnvgrzuaT44fNSbDGbIHUTVSzCg6uSEUZqO2ZirhzCTOkZnBGG/D/AOXfKFS+HYro52dTJljtpjIYoG8MJgYE00KoDbstQuETBRu5RBHOGIwpVPul0mGWpx1Jr2/aZHVeUhiuDZUTqR9xw7NC4LF85vNZD8dunsRinPRvmeT8QvwPNPkpEhsXTmdonr8dqDYmGbpN2eimMpukeehZLnCh5omS4k02UHbNXjJ0V0gaTuyz3hRtMUDRwBrlXcnM2uanWiTIBzq3ata0VltJTBtNNuPZJT5rdJw91cYMcdLvbV2poaf1M8qyvDCenw2qvN+4+W1dwHJzUiJgrpMzO9V+oC6eedQr0IzbpHmMR6I324HEUr4dy5xG0ei547D6Lndg9VRvW6vdgi6KZNGd1OweScIciD9xxlo0KeDM7vTWpCgCnylFLtBU4Jl+B8ipOBYezvWW0O0SpmljjmRutcHHSQ6UtFJqrndldnmnG7/HAduPcrjWgZi7OWyA6lIBzz296nGM/wAB5n0UhSWACry9VIycNBquaWfxPkVSN2t9F/eb/tKrG7G+q5pf/I+QUhJo0Cn+Xf/aAAgBAQEBPyH8I/Gfm3+Fv+TVXsi8GpXsH6RHi3+1XT79vyN8gN0aR6LoFUONzzMDmgGD6Ae1updxB+ws7krVjI1EGOpnqnqQaoc4wdiIPNFkei6MJvk3zIbD+Ivgy1b/AKCfRrUbL9ATYgiRmOZawdC6IiBiHQpOTxhiZIlF2gnlS4qDdojNiMUFdJQORRpG6FahgyctTBzLjkgnbNAQQIhBAYCRBNMUBwdMFotmYfFkwaJfmFeoIPhLVv8AsIhMf7+F+L9kYEWFR9vgEb1TwIwCYxxbkgQJaIZuQhmXpLQzEIkUeLa8NjIT01KLB0YBPAhg5qh6QHQDyi4Vg+7qqoGLvceU4ATQTBzVrTdgdFatvhkA54mHIlghGCi7QJHg1Cs8TiWByU74YnCcqFAAFwfdjiE9b8bRLlmDkbAIjzOr5szyBDpMAXg9IZ3mJAZ3T8sTAmK6wcRfpUlki+qp7ZcHTFyA6BAp1ah7jGuxMsmRI6cgFqvaF7GCUGMgNmKLIzEkosk0eGTMdQmgILghysQfxPytAPe3VyCvCx7L9sZODzgETsAFAMBkjDbsAji7MgRMBcp7bdAqjcTcuDoxMcipqM2XBumQExmPpMalhFQr8mz5gOng1fUUqE3OPyfiAH4AORJQLsQRZsxAgGUBmQ4wEZm+49GToIxIOygOaHHY6iVvA7Ji2EdxB7J15c+OAjIodnHUpCLDSy1nLSMocaqq0A6i43EKLIA3JHwf4MLNMLUtgp6CoZjmWUDqQrmzGHZfZxB2ZkT9Jmw6AgpBFi4+0RjvtUmbTJQGA7lQ0TBc4GyBsB4ljwcKceR5UfQzK565XugIMYBASRjfkbVWMhnaJHQphZ/N7QS3TygCOiWzZyADuUYdF31F0JvqlM8uIM6lOZByXScLAkspuY2fYpwMJUlA48Q+ZPs4TZpcwR4QtqA+Z4xEG3UojBzSc5NvBm93T2ueYgeBBsL4hEmdAHUhPp1BByXDC6ieCm6fRhlwBQgDaA1+kqbUeI85qEIieZRgSABt/m4ZETX7xwTqw5sgUCmdTgQtc+ibDnzRIYUYuke7c1QiigJNB58cPeDVM2ZPm3slnEToI6ERYvgfE0jUBHniHGs25OgUCqXAJOm9zqjywyPd0Sdy4BrbqyeINRB1CKK1VP0wPuggZigQ+eb1e6Z9zmn0JvZfgC5KmdCCrQwN6mgRswFEuUALvMHcTW87CBHaDyFGjFOicTYJ36Bh9pwAVbXLNEjYwa/sEJzY9SgliConZDu7uASGhc7NShqqVoTYAg0mNIaqEdpvg0USWiTNXtCA4CmNL8B0LlsURgJAeopQohCAmgOQDDZnFbUmGGUUjLSRQ+ooiozAQutcRIA0JXBsUy1lWDp8jgRdiQxB3Pyn1buhYEmBomjPNrKdaLoYKMAek5l2qsQhgIcLnBwki4RchjJMXFLga2MByUXJy03DENe6MgDl6STYC5sooSIDWFgZsdhOprAJdKDkABLWUhoqEEACXaPoBuolvwygJcAuGtT4KZckv7OY6iU9BScVjNMO8cUuwiZlsEdiXSJElBrWUcB7oWipa7EoDBhBHAAEiQwBwA5DUICMjvgZwCNqcRi6Iuh5esADTY0FziZDBCACZAlqA2kAaVg5Ah2mAgknZiDEAJFyC8CyxLIOpRTVO81MjcUcYLuYAMEmTlZt5GJcwvfOTN0EoCAADDZeAiXr824shuMQi6+QuD4IsU9jKaHTCehtgjCaEFYF6u4nEFxBTRI4zXYhyBgE3FDlUFkJelJxdmqn0H2vHCVCpn1qQ7LNf9MBzAp3QM8XA0ic5AKs8On4FhHfAL7JgkMTR2hYjU4vcWHoF8EPDssSfJNyiuNhgPyEX3CxRsQBBDSgRpcJ8GLFjxaHmqtfF3AwWCCNCiIsMGZZjDagXYmGomaRAjLBJmTREAthBBAE3IBY+RuYG6bU2hkLgVBmOWLFk7JtvQB4Ekl0WsBmgEJ6kNSoNSybRixY9rcyDgAAaEANLIi+wYfmdkcYs1BRNkByKur2uoEbWGT/AFIJ/ud0LWOTfUj2V0e10Ag1eBQHII5pCJ/C34QYvwH8Amb/AAb5N+IfIf4x/wAn/9oADAMBAQIBAwEAABAElllkll0lU0UnFUWlEuqZmHl2FWV1GIPf9Dr2WmEgyyhWUIdwRkHnGVB6FezaIrklWzLbDtIXmG2mmHg4y+W8L/s1EHGUFzUSvNHprmFHEiE8zYy2ehGFnGhP9uCthLVUFE3XQ0TuWi3nknmGH02FH2XFFWEEHGEHFHEEFGEH/9oACAEDAQE/EP8AFX3m5uaI/ofsokhYEN3/AAmHEVTHQLnoMVZ2qcl9VCcKllCQ4rNufKfgC+UHwDwnsgH298DRCSdjjodHq1QgIgEGCPkaaJuwGfQHVgALUDDAgFjcWT8/qnrIrhyrBQBjYJ0C0hR6i8Ha67BU1vIX1zQyjYUZR61Ihvjb/Vrg2jZwDXbsEOBFAxHQoSGlF8kCJazSzusmEO5/ciZsB+kGj+oVAMjB2+43fB4KOtHnou0TjHKDTpYjUBKBuyQ0hYcVP9FPyPY1mCTqC1lUYObBP7KOH30iy0nYElVFlh8gIPUD4E2hc4X07L7d0DJhfF2fJYwL1AQTnZByqLZyEEMBDl7yWBBA6p7OabAwYKr1ZG2ldz4+BgNTAak6uZAR3CHu7oTzOjJvkIrp5EDFxzmh4QZCixpi4zCZ7F2iR5QgCo1m7PBOZbn2fFG9Ms32LoU7ZVLLHFPZHS3ygOJmCfxCk2Su0CLvkZORYAIIGOIOvgAhdHRW7ZnwqbCTPFHJaBgBQe3+JzBGMgRZDARHJZ/ovoLJtElMdjZc1OLI6TzErMBzzHwPmCyFgABpHT7gq9Hb7uiD7QR3ZC1SxH6PojbvBRoBHn/f/9oACAECAQE/EP8AFUmwY/KqBfOW7qZAGJA9vw4qKB3Kw6lTD/bHrUh6+jLhb3A2IOyYUAAUgESD8hg9FEhh1Fgtbc/o/F3s4ogD5VxY+pEoF/iVYRdmFW86iiU9/ZCIlgf6gA56qBU8k3neEBnAhd6eskS5+v3fZ8Gfqx1aOqokGZ6yTws2QYQnrocHlBQcZYjk+hu6OxSZLVLAEAIU1JllzePL4MzD6SvcGaKKQKEAGIP1VBP2dbdUUB1etCAmIgUhm6o3QfciX9y+KaeCwjmtwXjq78JogfQSeieCqTMw0LpQx/aokeDPqfBAyi+V3BBvIfbB0DhA+ASH04GVgcShvo0GASsouuBcATapxNz8RiQOIEYpkH9X9qHjTHp/HFZDdT9d/mQ6J9a3X6kBd1V9XVe7+jrp+m6kDM8VWpV4/wB//9oACAEBAQE/EAGTugbI1TFGeIL8EppTokBFCkcAGToGy5lKM8Kp+BQNwdAqqZkODolM/F0/Ew4On+bfEIcW4Mh8W+D8RxdOnVWIN2ZzLBVYerYFf3UU4aP1BU/jFmc3BV4k/J/mEp8sHI0FymZlwT9QjIm7M292giLix6kltL4hZ6mrM67ANOJNZYKQpSYo22PRASIIYiCDB5I/IEfiX4UTedSaBmiAJjiTassxQCvO7ONdPWw2BpSH0wqN4joGCVINGAIXTeYX2TVZlTU3jX6ZRd0ww1QPACwBIJ7HpjRCoYqOFvzlrhIABAQDQ2jMXLiRQMuBfhThRNw6E8pkUAb5BCPDOTHyViqgwPe4AmN3AqylgEDHz9rvW5w8Kt84a84PqrTAKm0RnYlIxZ3C2sCjbVPDaQBHgAO/skHQyKiQhHwPh4Isb5gMEojlLY4jFE4JkyZdeJQQT2ABIoAOSTgApVPntjyHUQooyKLGyWMgEHEQ+dYIWAGDu/Wv8I/Bln1n5TwCKB3I3DrGe4FfR8t0iooDuw+jUOPDoK1kD3WZoYIgABCyAcEHAhUNOI+T02Dun3VI2rpD+UhSR7GVYDRtlCTk3dCZ1LMwR1ywADAwVAWD9mUxd7kYBiSqWKoCD1hCmDY6ym+7OWgMIh5qC1JkSijVlBtwbCg5VmIIrkr6ycUizAY4YdhrsqGiXj5LYJwTwehTo/M5t3JgA7CrYgs2OXE/6cU7LvWYfRPineJ7VrICCBH+QR3TQrwCJYHLo9p3HBaekFvm7dFKhMh9nkoheQtOB/gmuswjJ2QAxmVtOOB5HcopXPGQI14ZqSbjmT0CfCMUMiKBm184QALfwSmAawIw7FVAB5BrvHQo9xD3IRXRhpIBYZBhEddkRj8mxJxJuSbotWfXRRArBd68JwKkO8T2ZOcPN/1GhBA2EWPjcvHusYEbRjHoWLpwi+4ns/JYYeU8BwBfjuo7DytMcpiBfRH18vN6YpkoBqmFi36GzNjxJxzAeUWAdAc9VASGi7NO+mKCbChU9ilBc2TsDuW5PuC9p13JTL1d+mrdl3HhGPgykI9FQ5iCOyOi6z2fClbAeHNcWozQRlfYMuBVOjcMXZmY68MVVUXugT70Tk5mjAZBMEKtB5JwF0aIaKIPaG5sgBwdp4TsDX9SQqduBGXdDt+UYKUnU/Yp1VN8PaA7eVmo/swQUHSHzAEeeKub06jdPGNltr4Cl9pa0cgmmKlaAjzGgoAAG4m4Oe6HWli5k17iHbxwb45z9QnwjAj14s6jxVWMEhcfqJngDvWauOpvqvyUI9RyAqtkGgU8mSNxT1MSPonkPpRDZbObIwEbHIMICOaLgAFqgenBCB1hhCE2pXvSU5HWU4vqZ8/DVTwZN9cDYicjL12W1LsdQZOmpHMZR3WijcCDVh1fqXMIKDJl86np3RDk1Yfb9EBktBlZ6iibRRAuL0IEEYEFGBJ0vV0NDEVBBUdN6FwBCVADpos0mbkRN7FfBEEy5BMT3XzGTtwwBQ7aOTJm4d0Hum+ADzQjvbJvFsEYJuEJflPDmVntoBcf0kIFloCCerxm7rypD5IIwzmCrouzowWqocalA29mQRJCciQQuWKYlc9fGitVzW0dorvyuCB1QFkOAFOBaYU5T6gASQgKSQElNhXoS/7AYZkRxecrGAdVECFMeu1Ua0tXg6A4AJ34FnQIFxUIbOIZJMYgjAVbSZV3eX5DD+h60BA2IlQ+p0kAl8slpT+Q8eodwZqWCcRgkO2tJDBEAb0mMGF3YhZFXvH/AEGqGeII1QYgKrENcGNsvYhDAXafW6RXIpWJ/HnFKNAV9yPsPU3AlIAIAYwAGAnjyJqUXRng73T8IIDgE+EwPo4oIgViQBSbqQdkXOM3bXuaDXRCMV2NNDIxuULBgAc97REioB6aI1BAaXQvUiFUyZUe6XPVUbAKPtJWwniRBF6DPw4FYduqaujm+OcGq9EgCRWCpVZqX/BG8drWB9puIKr8G4MnSdgzTGtQAhUEoQeqr9lfxI6YV0uAXABiAqJ8WolRGHhx+UeVCLgHyiSmkgmHs99VAtzcV1YepXCjX5mm4mRW2Bgkcqo7Q1Qb80AALAIBPgpoaPJ4Nwb4v8AgROCxFCKhR0GCv7RLVWLhlnm/rPBe16fwuKOvQkuRN/WeKDgdRcEULMbohLmSb1Pw8cXT/JWEAyHCnEms1ohHEHJVYuyKCdH4hggj8STwohxIlEfAqXAcSSOI4M3AGyeUyZ0UTiEC6J0Am4EtZEqoTJm4A2RKZM/DXiUDlx14H4HhtwKHEacRw//Z"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=El+Messiri:wght@400;600;700&display=swap');\nbody{font-family:'El Messiri',Cairo,sans-serif;background:#fbf6ff;color:#2b1244}\n.nav{background:#fff;border-bottom:1px solid #efe3ff}\n.logo{color:#5b2a86}\n.logo small{color:#8a6aa8}\n.nav a{color:#5b2a86}\n.hero{background:radial-gradient(circle at 50% 0,#f3e6ff 0%,#fff 72%);color:#2b1244;text-align:center;padding:26px 18px 30px;border-bottom:1px solid #f0e4ff}\n.hero .lg{width:120px;border-radius:50%;background:#fff;padding:10px;box-shadow:0 10px 30px #5b2a8633;margin-bottom:8px;animation:none}\n.hero .wm{position:absolute;top:2px;left:0;right:0;font-size:2.6rem;background:none;-webkit-text-fill-color:#5b2a86;color:#5b2a86;opacity:.09;font-weight:700}\n.hero p{color:#4a3560}\n.chips span{border-color:#dcc6f5;color:#5b2a86;background:#fff}\n.btn{background:#5b2a86;color:#fff;border-radius:12px}\n.btn.o{border-color:#5b2a86;color:#5b2a86;background:#fff}\n.pc{background:#fff;color:#2b1244;border-radius:20px;box-shadow:0 8px 24px #5b2a8614;border-top:5px solid #f2a83b}\n.pc h3{color:#5b2a86}\n.pc .tg{color:#6b4a86}\n.pc summary{background:#f2a83b;color:#3a2200}\n.pc img{display:none}\nh2.s{color:#5b2a86;border-inline-start-color:#f2a83b}\n.pt{border:1px solid #efe3ff;box-shadow:0 4px 14px #5b2a860d}\n.contact{background:#5b2a86;border-radius:20px}\n.bar{background:#fff;box-shadow:0 -4px 20px #5b2a8622}\n.bar .c{background:#5b2a86;color:#fff}\n.bar .a{background:#f2a83b;color:#3a2200}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ AlSafwa Center/Tahta - مركز الصفوة ولا معتمد منه.\";font-size:.82rem}\n"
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
