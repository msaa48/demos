// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية الطفل العبقرى Smart Kids",
  "kind": "أكاديمية أطفال",
  "about": "أكاديمية الطفل العبقرى Smart Kids — أكاديمية أطفال في مدينة ناصر شرق أمام الكورنيش، وفرع 15. الكورسات والمواد: تنمية مهارات وقدرات الأطفال، بودكاست ودورات.",
  "phone": "01014701284",
  "whatsapp": "201014701284",
  "address": "مدينة ناصر (الشرق) أمام الكورنيش",
  "facebook": "facebook.com/437272326403751",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01014701284",
    "آخر بوست على الصفحة: 10 أغسطس 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية أطفال"
    },
    {
      "name": "العنوان",
      "note": "مدينة ناصر (الشرق) أمام الكورنيش"
    },
    {
      "name": "التليفون",
      "note": "01014701284"
    },
    {
      "name": "الصفوف",
      "note": "أطفال"
    },
    {
      "name": "آخر بوست",
      "note": "10 أغسطس 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/437272326403751"
    }
  ],
  "courses": [
    {
      "name": "تنمية مهارات وقدرات الأطفال",
      "facts": [
        "المادة: تنمية مهارات وقدرات الأطفال",
        "المكان: مدينة ناصر (الشرق) أمام الكورنيش",
        "الصفوف: أطفال",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01014701284"
      ]
    },
    {
      "name": "بودكاست ودورات",
      "facts": [
        "المادة: بودكاست ودورات",
        "المكان: مدينة ناصر (الشرق) أمام الكورنيش",
        "الصفوف: أطفال",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01014701284"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01014701284",
      "phone": "whatsapp"
    }
  ],
  "projectsTitle": "البرامج",
  "pulseRe": "الأكاديمية|واتساب|ألمان",
  "vars": {
    "n": "#1a1a1a",
    "n2": "#0d0d0d",
    "gd": "#dd0000",
    "bg": "#f4f4f5",
    "t": "#1a1a1a",
    "h": "#333333",
    "g2": "#ffce00",
    "lt": "#f0f0f0"
  },
  "keepWm": true,
  "slug": "smart-kids-29",
  "short": "أكاديمية الطفل العبقرى",
  "sub": "أكاديمية أطفال — مدينة ناصر شرق أمام الكورنيش، وفرع 15",
  "of": "أكاديمية الطفل العبقرى",
  "chips": [
    "تنمية مهارات وقدرات ",
    "بودكاست ودورات"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGFkZjAxMDAwMDIyMDUwMDAwYTMwODAwMDA4YTBiMDAwMDNmMGQwMDAwM2ExMTAwMDAxNzE3MDAwMGE1MTcwMDAwY2ExOTAwMDAyYjFiMDAwMDU5MjIwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAyADIAwEiAAIRAQMRAf/EAKoAAAEEAwEAAAAAAAAAAAAAAAAEBQYHAQIDCBAAAQQCAQQBAwMFAAAAAAAAAwABAgQFERIQEyAwFBUiIwYhMiQxMzRAEQABAgIGBgcFBgUFAAAAAAABAAIDEQQSITFBURAgIjJhcQUTMIGRodFCUmKxwRQzcqLh8CNAQ4LxU3OSssISAQABAgQFBQEBAQEAAAAAAAERACExQVFhEHGBkaEgscHR8DDx4UD/2gAMAwEAAgEDAQAAAbjwAZMYDbCZRjORqqvmturFCSnVZYEbgnHCiw5pS9u7oem0VQbN83KJVK0N4bwmZJlHXAZ2AAzTlxU6Fxp1HPBnzxO+qd4rNyu/fRZRTZysTmvhiyYOuThDpkocotJYdBZGkcZXRvoikFjAz9bHYFKNouunbIN52c+TetUcoRL+ui+nbjpzTe48ZxkZqO9FRnmsaJx5mWcXGxGw76KpTGmPXHWxoI1b5ULGqwaiVxi3mWBubiwzRXEu/LdpuOvI2Fp1zHbW6Yc5hp1QLc05cVO52uPGcAAAyUp6Gxp38pKPQlPcHZpeIzIU0lf7Pq231cd7Mj+kywUG1ObY9te5q+KuDA42tK2pdF5ft0Rq8ZDbJTtxU7kuPGcAAAAAU3clE6KIPI46+ophIp5AJB1T2fFJTUiiHVyp12kDMS+IOhm/lKFfHnkA6AABTtxU6Fx4zgAAAAMeZr3858XHu6oVyKYPri0ruulz0ReUEWQCp9uXV+ZxWkW9NLtkTW6R17ANsgAFO3FToXHjOAAANUNMa9UcZSrEshVqEvZNIXhezruul3574V17QDNOYK7NmynlyWJrylVYWayuu4GnUAAp24qdC48Ee13kIgX51NN42Zp2OlkJJGgiN00tqok0leZz0RGm+FEfr2pL78/K0lmVjdLFy2Yrw83Xx30kBjZGs1zFn7Xqrp24qd35WdGHVMmcpeasqhudaDfX7g7Ru6NtuiKK0hftB8Hq/Hzh3Ux8xkzzQ+bvStAdeFqSdhlHHrQUksup1HG5etcz/j261rNI2mdJ5TtvVCobbfROODaGTKFuPBdJAFDeABx89+iqhTu1vAKGkADhSV31Rtyn76lVc+mmnYM8zaudFKqdpF2Qp24qd6JrjxnAYrSzNeamMyetccV1mHDupaSOyIxsAbaAAaxqTmDXYANGmtOTg6ywkeuwAobSnbip0LjxnAAAEWlJp1pKU2DD07vI3CmUJm9Col+6ezis+OcWlrTSLTvacE7TvG1eWevOreAdkQABTtxU6Fx4p0C4inQLiKdAuIp0C4udQmCyG2EmveYq4GY2tJfTxvwuIp0zrcRToFxFOgXEU6BcVOgH/9oACAEBAAEFAvUaxESnloIeVaTqc+K2uS5Lfq2u7FbVm1EETZQpFGwRAyU4oxJGkIEyr4ZooctxgXvlvZJgqV40kO8WKq5BiJvOc2gyKeZJINuYXt23sTUXTOsVLanypHr2Ynjeu80FuwFpPNcltDmqRu5DptNNnfo7bT2JUJ1MYKbQqCip14SUo6d8LyYeEdWwDrgxA1lqvcgJpRVSvzkeHOGO+0tjDwmvoxVZqfGWJ/htPJGvuSQBMOPW5VaxCMy051sxCaaTSWSx7u9LIuBSywtPEt6UrYq0TWpndnZmHblzDkYyVyjycGR0i5McWjAlwgBsKNjIjErFwlhY+n2W8b9BrMSjkKQbMxIWaIyLkhEXymZSskItKMXk74ppjKKdaUSqBpRXzXkonApZPSLaITpj8f203nbpwstbxha65JpppKCAHuyr1YhTqxXiVrtH4zra2uSBWIdU8dECZvUfHBMspRjUeDoai+kInOKkrx++XpWr96QcYGCaK17P1C/3RQXTLGk6ZE/aFButCWiR92dns8UJRVOfEjrOkTdQy0hT5N7bxe6aKgoqD6d1mZ7P1GqQ5Qh7MjY7AWZRZRUekP3jZxMTElHtz6DQZco+t30spd+RNkyZR6C/hJllYcLHQbrHz5D9RzdpsjkSl6N0ZRdRfai2mdZ6CipwdoxdYsn3N63WUKxDMjY/s12VWpI6BjiRInWaHyAFV67GA8XHKmXjKPnZuMJw89dMha+OPSxNDm+Z/wBeKw8ND63B8xAdY3/HmKXJq81TLzh0MUldxFiRlaN2YYyG+s5tBr1v5M8fjnMmbSyzbrwVCHEPWSjHgTGN+N4rIUnrTxdrTt0dtoUvjWFfH3GO/wAcqsXIhVh7Nx6mGaKZtdL8eQBKDabrJW48LOOb8SINpsfFTE9XIvFQm0mtn7MC1dV4/wBnbasBYsMfYfynHk1WH5PCSysdWKcdC6a6O+kL+rK7b8MhVd1SusdvGIeF3wdZcezQjrxt2HsyAFhR8btSQZU78T+Jq+zeJq/cP1d9K3ekZ6VNgR8tK5jXZ6uV0oTabeuxcgFEOW7KnSiBvTbx0DJ4HpuDMMh2IE89o2QENHys5qvjCFQQRE3rdto+JHNExZhprZxKGYIy+tuvrafNSUsqZ1+ewg4eToFIYf8AheLOpUQyT4oLr6SFNjAso1hx9f8A/9oACAEDAQE/AdBEsFROjolJ3RIe8blG6DisFhD+FxUHoyDDA6+IKx9mtVHqukqPCh1DBIIN8nVrVGb1Uq18pnhNfa25FNeHWjVoERtGLnvFYGVUgT/wVF6cZE2TAmDmQmUxlGawHZaRs2WJ/S8NzmtZN7nEDICa6abWjPqXgjxlaqDQuqZ18ewgTDPXjwVOeYhmfaKdRCoDSx0tAfO7DTRaR1djhNhvCf0ayLtQn1eBtHioUGLU6mLA65ouc1wBHioPRxh2w2dW734jqxbyDbJqB0fDgTedp15e5dM00xtmGdkY5n0XXzFV9vzQjYVx3i1NjNZM77jig98bgE1tUSGpCpDodxsyVH6TMwFCi9Yya6Zc8VdrYOHHjopMibE1s5BMomaAAsGtRhthUDdK6RhV4bxlaO5EyBTjMlMMiD2FAhViT3KiQ5BRmzrcQVEbOYT21TLQ24a0OEXqhMAkAoTlGF6cbTzVLEii02FQHVmjUhwy8yaJn9+SIlZkmtLiALyrKKyZ7uJXQ8Z0UEuPtFU/pWIIkWG2VW1t1vG3RSxYqlZjeSoplNuh0EtAde0+0Pkcjogy6osbvxax7mXN77UGk2AKjCHRtuI4F+DRbL9VSqU6O6ZsAubl+q6Bdv8AC3yUV1ZznZknxOikjZULdbyUWHI1m3hNdWVD2WmvuRtiX/r+2xFNcWkEXi0KkQusb18MWH7xvuOz/CdPRcWp1/8AtuPgNMYTaUBIDRRqOYzsmi17sGhUmMHkBtjGWMHDPmb9NFpRgOmLQbHNNzgotAEYdbRtoe1D9pnqERKw2Jjy27IjuOrRej3Rto/w4Yve6wd2apVKbLqYNkMXnGIczw1YMZ0I1mOqkIU6BSbKRDqu/wBRn1R6IbEtgUhruDrD++5O6FpA9gHkQh0NSP8AT8wh0I8WxIjIY5zU6JRbp0l/5f34qlU+JSLzJouYLAOwmm0uKy6K4f3FGnxj/Vd4pzy68k8zPW//2gAIAQIBAT8B0xIoYmxwcE57juiwKG4m9Nm8ybavsD/eCc0sMnDViTfIDvQo5GKqF3FNhuEybAqE+VjrnXqkRBWLWGYzVCNWtwHyTOkWm8y5qkvbEh18jYVWRZVEzZO4aXsnzQikX2pxE6wdVRiVrzPknPJ9F0dDa0kutJwyC+xgGvCdV4YFPogJmYR5NNifR4kWQkITBcLyurh0cTO07BF5eSTjqObNOhKUioQCiDEKhh1XaT3VQScE/pCe6O8q1xm4zOs9PvTDIoCs5oTBIKI2s1wzBTBLu14hTjagmPDHTKhPrieicy7nrF0lEKKaU8WKgOm1B4JIUdlSI4Z2+Oo51W9AzRW8VGbJQoIkCiuj3XhCNUjPGBKprZ1XjkdAfOy46Hnambmy81NOm+wXJjKqpOCaJAaKEZPUcTe/moEYOaYb8cUYZZ65qLabL226CJpjquw7uOemOLuemj2PCvLjmUWpz6vPAKG2V95v0xIdYfJNi1bH+Ogiem5BPjBt1pyUOGd51/y1XMDr11TmbpnwX2gjeavtLV9obmjScgSv4j/hChwg3jx7HqmnBdU33UBw1v/aAAgBAQEGPwLshWsBxWy0nyUqhE+P8jvDxGibu4Zqw1Bw9Vvu8VtbQ80Tf9AtgVpcl92UCbLF8EPzKqN2n+QW+e6xb577VVdY7yPYTN2g1nE2nRNru7BVsMBqPb3o1f8ALSqze8ZLq2XYnNF+Mi70RcbSbTqA4iw6hGV+pUdN0E7mbeHcq5f1k8rB6qxjfBWsb4BEHAoFkSw5j0W1E8AnBo3pDiU53cq43mfJGRlOwoZC9Ob7zSE2tgZH5KbDUOV4W83zTNus53DBOPHT1cC0n2suXqg0f5OoWnuORRG6ReMCpP2D+VTFoRisE57w+qqOE2+YXtE8lOVVg/feqjbZYD6lW3ZC5TNwVZpktvZPkuthWzvAx4hSiAzGPqrJuPgp/wCGhBowV9Z2Q9VI2D3R+7VM758hlrZPG6794ItcJELZcQtpod5K2ADzK2YUNv5vmrXGXhokLyiHHaOIw9VVePQ8tGyZLbYx/MSK+585qTGAfvgtp1mVw0V372A939ewk4cjiFOVdvvD6jVqzkrL88dFV4mECHTa673tXZFmeCnvPz9Oz2mCeYsPkm1STWnfw0gjBB2ek+62xv756Q02LdrH4rf07aFyd89Rze/Q843DmdRvbge6weduo3jZohs5u8LNTkgc+2iO+LyFmoDx0S91o87dWq6Xdl2rjibG8zrDkE6I57rcBLBOZ7pI1GnMdrZuMu45nWbyGgn3gD9NQfDZ2c6rnfhE1VqOhsyxPPXGiG/mProD8JkaC3MfLtTK5mz66OsdOvMWZA6DVls5ptYCqDO/ST7pB+mhzDifAosdeE08ewDQKzzc1bcq3DDST7Rsbz/TR1rxsjd4nNO5t+egn3nfLUiNzadB/EutbvN3uI/TQ09x01jtw/zNVZpmNDnZJz3WxJ2zw0kkyAU/ZFjQqzrIf/ZSCid3z0M5T8dVzciR5r+46K7fu3eRy9FI3O+eoWj7txlwDtENubwmP9h2y76aLnE5BpP6KQhuDMrvElTi7Xwi7TFHwnQBkNWJzn4pvf8APQWuEwVOFtty9oeqqxmuHGR81MWhE43DmviBrnnihoLTijBfvs8xrEZiSY34gPPWnmweiZ+HVtVb+nD3eJ1etZvs81k8XjWl8VbxE9aD8Ql5qWWr1MO72ig0Ya3XQrMwpGx+WrCiDCYPKWtCdhDDj32S1LV1ULHHNZuN57CvC8PRVYv/AC9VMGY7TaNuWKqtFmXqs3Ynsp7rs/VZD8pX8QS4hbLgew3pnIWqTBV8yq0TZH5ipNEu12dg8LlZtclvO/uVoa7yX3fmvu/NWMHirwOQXtu+S2zV5WlbItzN/wDI2ia+7HyVxHesfFbnirGNHd2f/9oACAEBAgE/If5XFuOoy60Ludj90EUgEwceAGXUA1VgPQD+RBixX7z5oDg1JrYMVoU47SY+v0isV59Ih1/zz606ZWQXoJXXIbO7WObGkPs1juJWbRa81cDMTdsPvFLwGZu4Tq7d6dlLaz4pDG2seacBmwcz4aU+vDGMXTd21qZLU6YCC2CdMKmurg2V0+qQKwI0j/aHhSdKKwmx3WSnOrDIOF4D7bJRVvcej+vVwm38DbXWpGMV5BZSCFCm7d4eer8UrnuEZ9ThPASLvaXLnHEAjcbJUL7msQzGuzS5VmgluxXD/qKwHdL70OiJ1+qlMQoJyYqAdATSd/pU0ijenu/VRBG4bpM49KTDswel34qI33d49m/eryobDEmlXtrcunWovtA9SCkAESA5LPupWa2jw4nSoHL1+sVilwUIAM8ZxqWgbehwQXmA1oRecOXV0f8AFXGIxXFMV3X0WO3HODB+9qn+q1DyYwRyaiR3cV1xOveiJBMxkrTZDjOjXcoSUWHs3y2oUjYWeW1A0sMuAZxqaOXJg1OxV8Yy/pLzpkkBK0GSjYMk3MGoU5jFfVTcaudi9zU6lGIy1ZfoxmuTKIh1WkmNcXtOmmLWCeeq5rzqWO6++ApTMbTQ6Tmv0Vaezf8ATrR6fxgZO7xjSZscfJqb0pPKW3bDxVh3Iv8Ak8VcXdQnuE1OvusK8ooiH6CzscBg5sBTFiJMBmFsmvinMBycjVZn54TsvyvxhT3E+QKDdv6HmlEPMJy6QKx92PYKLsBK2A1q0P8AZ+Zc6HrxajBtyn4wpZsO7B3DyUcZXUgESzfjVoaycz/INqFJw+Y3HEeVX4NAbDPkm9FHBaOX9Tsev1NRT5nLky54/wAy7Sn+98qEziohaRmc+A5p3YKkeVEVk858U6H2Yxevw4moQiyY2N6unML2fSowCwUf0WLRu4+qfEWNGzrZpqLW48SdselRcZjqx3KFH9dqR1T9KNKnXfR1/wC8FvXU8Hu1h4zxMUPagPwA9/6taOqDsPBQ48PZBpSVyE/L5UM8cVB7oWJTd/2f63zteJ8EvT0AdFKTr7FDQW2BEAxZ0p1vpG3j0doB7n9ACrAZ1Z3jG98uW1HgVKptX62hwNMOt4vJxgajWaV7nho/kMrZK/FSJzNCc1GGxRwjS4EgNUKiGgHbh7s/gfNXBWaxyqA+RrDai3V1/wCP6B1oXIWkASmK2/tQqAuOKtkU14b3CzRj3p5uAQOG2PFqF0uZeGrorPEYdgh6NB5CwlbGieWDS9eSG581jby8WA0358Ynci3Z9F6uqM0BfwDLVocCd2zsI4ta0Q+cSeSr1CeY9irHWcHd5+zlUlq1MDqFHBAEzeD/AIJQuQcBVyW3XDzR4u7gJJHPiYYUq4BS5PpjV3aVDg/A21aMgABAGRXJAuxo1Bfxd88WjNf4FkK7n4KmqJNy29n2/wCKGS+DJ3wpcACNxo0PjxMHL5orSE7yhWtEU0xMfxQzUhP+0iPdV1FWjDnAl9qiWEf6XF9qAAEBw/QUX+Kujf5rb4Ox6Ua18Uai3lUijgChHBp/P+Z+TRgxLD8SPNTJkzrpqdVhUXOGTez7q8Q9qGEkxc2rBWHZyaA2Ngnoerec7iKZbrOn/HqR+q9p+FQXY97/ADwTgKEqoDFpM802WrQiEkcmjjEW71sh9Ve8f6A29Ww1jknu9RImK+P7qCDAB29JnPWcN+h5rA7HdzfS1loMhlq8taMsFjq3PTAbHzJQ9H39KUqZeDuYPd6UHEyqAM21XWxYjHk0N6/eRkbetlao1xF02Tf6U0Z7W2cnzQwSZl/4xxLnYG6q3Jp4Bqq10/4m38rC5LPkqRk6hehcHdR2xr3/AD49bDG1TIgN19Vg+ueLSMimM3+jrUfw8vN/oZhJHJq8/oZUxJAZuGm4QjISeahv2NqMwd/1Sv39UgsndP1VnJfM81DR3JPgVdjGn+Cr53R3f+G2gNyamZu6Hwr26Ktrv1rzmWvaYVH8v//aAAwDAQICAgMCAAAQcISxZ4Fcauc8IXNF9R/ae96d5iUpbceM132ne7IU8+fnC+24GJ+oU88g522vUv8APKFPPIvTpaRSvPKFPLIaaJ3LmtPKHfXGHS0jNtkvaMHYVhVvsKFJgA9HnPAVPDawTBKFPW/qnPOFYInKFPHtR8eE8Z/PKEMMMA8Y4EMMMIP/2gAIAQMCAT8Q4LiRzIq9ENlYltmvKpA8YmehNmoJxzIBtqTnFISKhsBhm41HkiAOwc4v1q9EBraiZZPb0G+GdR5/ihjJfAzmgnA7ebR81vTQNnLOg3sNICJZbsE4VO7oyLzBCrUk08nJHhTmO9p+qNhekbZkuVGdE0uMTlOnE1rqXDehri3x3liPNQA8l54QoqRnlgBnHzhanrHOS5qae9IyJ5hNqg0DmMFPEINW9lquY4jAUhBvxQBYD0wDLgdMSt0GNWor4m1vlJhRT2KmYYtqAifQo2CA9U2wLRYdSrPXPWv9pqcaFSCtnEqZvr60gNnzXY6iDQdynA2unap6mlCAMAPb1MGRmrWTgoIioRZAvapE1Xlq6a0ITBqR6EPT0Ds4aAGKrYGrU5kMokZHk6UQEoBG9cilmehUqh7BobU6jMMyFohqmeEsqK5LfK/C1W0LgPc2HHLhlFeM3AP1IUzcOlGucXl8Ja5VprBYD53VETc9H+/cPCR7V4SlDeDUoxJbUcSoZkR34w3Vjq0IU0U7Uo0KJol6HSAXV8nbjbM0HU++MQ1tUQ0A4QgtZOBxV10KtE3lmbvOMEg2LJxEpqmbm2xQiQUYjZKVVRKdxh4oONTR2uMMZ3YvFFiv6cOQ9I9GYM9kwTnQGjMJ6P8AalweXxNFbB1+VDSdHM/mra5jMkeCetYyAwmxfalo/WKx/gIuKOpaoTlVj3q1vf1cuenu9X//2gAIAQICAT8Q4COdYpd0KxBG+NSimYxNTlbdbPvlVqbul/erWj4dx0o4tHADkq/VWvdQlgVsyj4cOQby1Cp5CgMfgnpWWL0wXXMxq6UcMYUs4+VYom5X/EHBWQ2Z/iWm9hrv9VX5ejn34ThTuUNeVYgfoDz8HCU7K9QZCZ1EylocNCXpSyOX9FLWgHpVqhGoytwW/KoQrZmdyroS8h6euOpRTzoBllCIppbkhlMc/UVJKxTUtS9FRpp8UYHC1aRWPQASoqAMROuNMCXA4Xj1IUzjRtV7ReDziftYUNEnAZPuanBv0mbpSAlwp2iNTnX36xUgG1NWnWp/vrkgvZTENzIYCrTKyfjrQyFCETGzX6EOMs9hxcrnPvXUB70DUXVW1GofEiibJdaNOsLTK0M3LlGIdR7cSVJjD5oRVo2YqR6UIgTwWGJShNTmUnm7UOaV+b81ur+BJpxBraUJgDker//aAAgBAQIBPxBampqanjPCaWcPirhC2F7Jjcik+rvcT4VkfsJlG1FY9JzBDDdaaPAkoan0FPECQGqwd21XYu6XqASCOYydys4bMNOe7gZ14aJdy9DnF/nOnR34A5CPxesSuRkHeAygxqJRQRV2GA37Uk1Fe9GDwLeWowhma0f/AMxfBzpXDNivJN4PupcP2x5EPK0eTco35o0SC2DpCew46+rHBMkotyFY2BmyLtqTIpHCrYuELzAYXauk7UShGgPR+d1Ttkd7dW5aGjKyJMJdiYvpjnUpgZHK6bV+3ElFq1FbaBOd+JwF6FWt8x7xyFHboTnd/nWsesYFuFBmKBlSW5G9OjLrasHUE70Uw4FPsCGF4J6iZCTjRwNEAouI2R2TGv8APx6Y+yoOZSmrnMMzoUCEPuu4XzUNPR4VFeZnxeUkzfbgSZFBbhFIpfHyZN2KIwYUYeHOMqUQsTxzxKEya+QW8ox/RSgHsXDqWrx2MX8kVMMZOAk+FIcU2K9R10bVbP2PzNSzMrSd1L1FXJgzyfeoFEVACqoAMVWwGbXzhJJqzODdTrN1vry5uyFminhs3BnBj2Gar/gy4ANuVlxWsUQzgYEhzJK7NI1+xzrCa+HjYvBWBkf7ynlPGMlgulOrfDnc5hbudZ43FA557nRRgJgYBWuKhMnrGc0ByXn5Xnzp/wDFGg59TUo7vECOSKJnTVydmchqF+AwSYUDc4juOaXqFYGYQdPunapQTj9yDOln0b4nfXrbK4op4wW0+xh7/kWb4icjMyTBMhW6Pl5zcukYL3PDS5ECNCdsQyfwyrelV0bBG1W5Utt0C6v7prU0cgTgzJRaMW/yhuUJKlRug88TqVZa0G7+aZOOCywq2Sf7knrNWjkQEqsADNpfKrzNaHgU+jNu8eXwaqVpQgWSX8D8lIVPU0U4FOwTPJx5DK2FYs8i5XXwKs0vA64nRDX2VCOjcwGIwWiMpKdikKVw4I77OvHlJWKDLlBtvUIKCOBT6YKdTOce8A9DWJYZKNwCZ1HBiRSdQ2gVNWmQVNMA6NPDeum0lffnlQtwaqaERe2Xp0t/6cUEQMABAcgsUdBHEp9c+f7IaXKwKuJq8XKe3yIetOkj7zVjeTRCniTWZ3x78Aekp9TUYZ1+FZ4CBqWtoT5Rt7KVqeA4d5PdShA4osgBzUnmsJtvRPht6in1YKgJn9quZw7GlYpsQdqauGvzULk6jIoQI4yhGaFaShpxAmDBUPSU+owoc/TBoV7gY+CoJzK3+Xc1lZjwMFlqwqZPNMUuOsHjdNEL9ETR6Sn0kAAqmAC6q2AM2oudsNvgR93CtqB4R4qFHDX/ADgqhGeHUeCYQKT0lPozFWLf6lhzUo9A+x0jstVpy+iERSfdwsFf4CgKFRxGCXOjPSVnKTszPMRyrBKuxaD+NT2p29JT6EmhSE5G9fPKrizGTpRrUcPa8RbYcWdqc1A2AmSFdgQus41BvrVbMlzGVFGoAJ5EpFQpalNtsf8AiJKlRfvjTZLmzV67dZfA1IFHAeBTTxLfe4LyPirdZChkIjGyM83EsVPVHk0kfKhKW646rWMIzkrMfsaV0R63VbP4C901HDDVoJE5D8BU3Ag9AYAuPl8ukqTeiUZ8YfJD1pTwngY2g9LHXGidBsmWyZJpRV8pgPJGl1uzFOWD8cU7KegGb+vUXTIVvv5vSxSmUTez+Hsmx+HAQBYAyAr8e21evUh4s3Nvt4sFHY4Nnk4+KdD7api/8MPigERMkJiM1ODlfOe4aairVsPTxfjKsGpowACI3EcmvzKwBmj/AIpV8SMPAFZS10iMCXHBouFsFTOGUoeI7pdtF2yFLXcib8nC1DAAgAgAwALAcFCurnTUbRnD2UZuHYw+PQca03I/lxWv0KUfFNUcKGkH9ZxMSs3MTeiYB7baxktg8rjonfWhxcAJ+QaMe77J+VZ/56YNyjltfaUkgTuEy1NGsZZg/ghrNzKsP4e1F6j0Apg11vlWORFd70hX+jHqZdUscFNCjKDVLAGN6mcmShE5rJCRNygEFPC+28fjn2WoiIDH/S8elqP/ADufNR6DNGgsLxVHDgeQg9uMUsUtcrWAf6tVqNWI055huvF4CSNawAva2a8tahkW3vTbKhn0NOjrf4WfSkraAMIznehB9WlQAc2rqSd7fc0uqATH+B6HiRUCJCajWsgHIpOA2O+z3fCgD5IgHt/GFRwgZbsiNsubVh1Zkoed2LcL/B6T6EqQz62R7znjX6BKP/YqdZ7vXwPNFTsYJHdXqfTNEZQDNsV+c2nJ1afyCB/xHSaxmrXvPl2UKKMXM1xF9T6lhscEj0akGdpK/dKyBE8JYfNa4iT4PzVrBmwp8vbgWclTebsF7RTSWPgSWaKxgdzMzrYeatZf2lh0qPW/wigpExAHmucKZneFNW4T+ReKfnmkpU1Ju8UEwKj+P//Z"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Rubik:wght@400;600;800&display=swap');\nbody{font-family:Rubik,Cairo,sans-serif;background:#f4f4f5;color:#1a1a1a}\n.nav{background:#111;border-bottom:3px solid #dd0000;box-shadow:none}\n.logo{color:#fff;font-size:1rem}\n.logo small{color:#ffce00}\n.nav a{color:#fff;border:1px solid #ffffff44;border-radius:6px;padding:2px 10px;font-size:.78rem}\n.hero{background:#0d0d0d;text-align:center;padding:28px 18px 30px}\n.hero .lg{width:106px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 0 0 3px #dd0000,0 0 0 7px #ffce00;margin-bottom:10px}\n.hero .wm{font-size:1.9rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#d8d8d8;font-size:.92rem}\n.hero .btn{background:#dd0000;color:#fff;border-radius:4px}\n.hero .btn.o{background:none;border-color:#ffce00;color:#ffce00;border-radius:4px}\n.chips span{border-radius:4px;border-color:#ffce0066;color:#ffce00;background:#ffce0011}\nh2.s{border:0;padding:0 0 6px;font-size:1rem;color:#111;border-bottom:3px solid #dd0000}\n.pc{background:#fff;color:#1a1a1a;border-radius:6px;border-inline-start:5px solid #111;box-shadow:0 1px 0 #ddd,0 6px 18px #00000010;padding:16px}\n.pc h3{color:#111;font-size:1.1rem}\n.pc .tg{color:#555;font-weight:600}\n.pc summary{background:#111;color:#ffce00;border-radius:4px}\n.pc img{display:none}\n.pick{border-radius:6px}\n.contact{background:#111;border-radius:6px;border-top:4px solid #dd0000}\n.bar{background:#111}\n.bar .a{background:#dd0000;color:#fff}\n.bar .c{background:#fff;color:#111}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2#pj0{order:4}#pj{order:5}#pk{order:2}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية الطفل العبقرى Smart Kids ولا معتمد منه.\";font-size:.82rem}\n"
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
