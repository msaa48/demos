// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "ISC Academy",
  "kind": "معهد تأهيل مهني",
  "about": "ISC Academy — معهد تأهيل مهني في شارع 15، برج هيئة قضايا الدولة. الكورسات والمواد: تأهيل مهني بأقسام، لغات، شهادات معتمدة.",
  "phone": "01141187414",
  "whatsapp": "201141187414",
  "address": "شارع 15، برج هيئة قضايا الدولة أمام مطعم وصاية",
  "facebook": "facebook.com/103154578841506",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01141187414",
    "آخر بوست على الصفحة: 19 سبتمبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "معهد تأهيل مهني"
    },
    {
      "name": "العنوان",
      "note": "شارع 15، برج هيئة قضايا الدولة أمام مطعم وصاية"
    },
    {
      "name": "التليفون",
      "note": "01141187414"
    },
    {
      "name": "الصفوف",
      "note": "ثانوي"
    },
    {
      "name": "آخر بوست",
      "note": "19 سبتمبر 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/103154578841506"
    }
  ],
  "courses": [
    {
      "name": "تأهيل مهني بأقسام",
      "facts": [
        "المادة: تأهيل مهني بأقسام",
        "المكان: شارع 15، برج هيئة قضايا الدولة أمام مطعم وصاية",
        "الصفوف: ثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01141187414"
      ]
    },
    {
      "name": "لغات",
      "facts": [
        "المادة: لغات",
        "المكان: شارع 15، برج هيئة قضايا الدولة أمام مطعم وصاية",
        "الصفوف: ثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01141187414"
      ]
    },
    {
      "name": "شهادات معتمدة",
      "facts": [
        "المادة: شهادات معتمدة",
        "المكان: شارع 15، برج هيئة قضايا الدولة أمام مطعم وصاية",
        "الصفوف: ثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01141187414"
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
  "slug": "isc-academy-3",
  "short": "ISC Academy",
  "sub": "معهد تأهيل مهني — شارع 15، برج هيئة قضايا الدولة",
  "of": "ISC Academy",
  "chips": [
    "تأهيل مهني بأقسام",
    "لغات",
    "شهادات معتمدة"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGFlMDAxMDAwMDBiMDUwMDAwMGYwOTAwMDBhODBiMDAwMGJhMGUwMDAwY2ExNDAwMDA4ZDFkMDAwMDFhMWUwMDAwYWUyMDAwMDBkNTIyMDAwMDRlMmMwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAyADIAwEiAAIRAQMRAf/EAKsAAAEFAQEBAAAAAAAAAAAAAAADBAUGBwECCBAAAQQCAQIFBAMBAAAAAAAAAgABAwQFERIQExQVICExIjAyMzRAUCMRAAEDAQQGBwYDBwMFAAAAAAEAAhEhAxIxQQQQIlFhcRMygZGhwdEgQlKx4fAwM3IFFCNigqLxQFCSNERTstISAQABAwMCBgIDAQEAAAAAAAERACExQVFhcYEQkaGx0fAgwTDh8UBQ/9oADAMBAAIBAwEAAAHZQAA4HQAAAOdABlmHpLXDDLB6T1Mpk559y4kp5V6AdAAAAMa2XGg2UADnQA50A5SOebpQc9qbhlLRDfnry4EHIDhFr3k5MVBTqeizOT6L4V0mbZvG7/nQPRjWy40GygANnMfzy9ic8zdZpo+Y3OiJ+k+eJdwk0Scp+vBLRkp7buoe2wXE4m1ON5QkoGfI9s7e+o6S8dAFumNbLjQbKABUnffSWZ1b6US74xWgbc4jXmK2SPn5mDqslq8Mi7rzpFJRtI1qx2jpjW/xtF562iFdoR8i8ScVtbzKS/zRqDhto+NbLjSL7ZaxZ4LvnCLXebCqxfQ8vV4uWr05DVRNOStjzH5yGVTU8uYrx1Xwc8+eqhK6bjNgRf8AvYqFJovbN545bP6HLWeGU8TONbLjXlXZYiXDhn9jSbouqtIz6TvPFJaM9oxVXsq0xAXSHcV5F9fYd408LrryeG+kbhTFrSvHWqBmq4i/U0OHSjXNnXbV5wvasa2XGvSmyx0hWmvmyxvH6gzkYSbU5AVS1VRwyrsBOQDmK1Fvm/pNzqbfNA7fLHj/AJCXivCazPXoGcgG0pqTKS8tJKHmaVb23hfGtlxp4psvj2cKvaGLRj4lWFa8tfD9CNZtfEt4jvXvkv2P8IdkeR/hYlk41EJfjXz5458R6fvlonKS59+ri7rk/JrK41suNOveygAR8BZUU88V8tak1siNedL9XZWajSnp57jeLpTfIT1wlWrQ9j/3Gy3j3JdkKZEkvHKptE7paIaYs77uNbJjbz3soAIQdjG3mksrpUUW3alsnt4Zfca/SnaBA7fBdTy0VbrsPXZrVknVRttUhk3LK13iTRUzJxoCkatQbyr1ZQxrZcadqbKABzoGZ1nULCqzIuVQau0EZQ98xOU1ekOGc7Xs/mu+b1mD/Wedqt0VSQd8Wp1xR7m19XVc+AOeVu41suNBsoAAAAAAAc6AHOgMq/bO98c6HPfISc4jxs6BQDnfXeHQDGtlxoNlMaA2UxoDZO40BsvMbA2UxoDZTGgNl5jYGyGNgbKY0BsvMbA2UxoDZDGwNlxoA//aAAgBAQABBQL/AA5Zhia3mndBmpWQZ5R5eIkNyIkxM/8ARImFW8uwKayUr7W+rG7IbBsgycooM3IyDPMqlwLLfbsZVgVrInKnJcl7rimi2nh0tOyZ+jDtU8I5KKEYm9ckgxsz7Vi4EK8yeY3dOSYV8dGUbIx6FHxenjJJ1VoR1+m/sTEDNZy+lJM5qlTNwP2dmTDxTt0ZRrtETHFpY7j3OkkzAn2b+u9j/EqTByipKMoKP2hk2TxAnr+xcFFXkJNTnUdOXcuKnNS0DjTwKgZHCjiPmB8lJYCNDciL0z5CKFwyMJL5RlxafTo8PAbMXaKvQktu1avUaXLMiyUzrx86DKzMocsBKxj45mCSWmcE4zC7ERiHFZTXadYvIcut+08TSScnxQAcisl7Se6vW+yGNxzSK7kGhRG5P6atwoHMI7sdeYqkrIzYGEmkabCxmXbi7vSeTjJYxUc0kMAQs76Uj7eT5+q1NcnarGuDp2dkwE60/Rwdk7aVC12Dy0G2xc3OMpBZ+kNXtn0nqtM6yUs0RBL3oxsDsj2sQH/TKHymWMm7kcr9+1bsPXGexGdbHVWjCG/HOeX/AGqF+9Vwz/Ucb3LEkoxMBsbei1KQIJxlatE9U5K4SK5UGKLCfN3XiL/ZWG/CZj8UORFnyFICBvqiHe3d93ezwo/xcTvkDNWEahGo42BpJJnn6FNp0dYCQRuPTIfpwvzkf3qlbghjezA05WqsxXsiHChkWjZ7dYXtWO8ao/xcN+bCzKxN2ggtNI3WPUChtBKifTVLTTisj+jC/OR/etOtOuLri6060/TaofxcL+fS52mGP8ejttSfSaYWZTE6L6kzcVzQzM6c9IT2mk27yID5D3WRSaQlyaOXkvaJRTk72BcgGIW9MQcWOd2Ulw1XmKVHEbuMRrwqlrckcDE5VQJ+wvCAphJmKp7eGbkcWxKB14b3322C+bobiF9t6Jo+SlVNP0MiZ37zJ5JCJvEIAMn5mBcpBApJGCRpDYjIWAtipPxjVaHfpivFLLIfFpfdQy8EV3Sq2hmKaIhZ8i7LzN15k68ydeZuvM3XmbrzNV5ysKYGiFrrOnlYhBVZeTegQYVJs09U3T403Q482V2iUD08rxU9WO01qicHpZtqpiNqxbjqtJLJaNsaYN5fKmqSMmGQHAuTemecYRbMi6F9s7bVvEs6inlqlWvR2FbxLEpAIHVWkdhQVIqrW8ttVcec6grBAy5Nv7F+vNYOhVlkJTzcFDy1YqhO1rHHAqmWcEccVoYcOAlZvx1kcstwqmKGNEXFCbF0yUBRFCfMPXPyGXo4M79beKGRMUtQ58vIbVMYcyhrhCyLSg4d9ELF/RmhGVoMXHE/Vh5lHEIf7P8A/9oACAEDAQE/AfZfahmOO7NDSm5hw7J+UoW7D7w+Xz/Bc4NEkwPvxTrdz+rsjfn9Pmm2UJ10YuQDXYOldHHDlT5KzvHqud8x4ym8a+w4wDWOeCfpJNGD+o+Q9U6ydcZPvEkk9kck99ygxQcrfBaOxxy76d0qzsr3W7t/0QAHD2XOYdkkcpX7sDgSFpbXXbIAzdnHhCdYlzq1Pwjz++1FzbLrOazgBJ78UdLsv5j98VesrTq2hsz3ffehaP0c/wATbYffH3971IcARWcIVo4taSIkVrgrDS75hwu7tT8NyGiG9JIMHv7FYtryX7WtC1jA3rPMDw8Vb237uLjTL3Vc5GcTPNXTuQC0XSY/hvqx1K5fRaN/Ce6yOB2margGAxNdREq12gW3i05FaLbQIe2ucb/TNaZbtfaWLQMJNeRVtZ3jbPvDZcaZlOeeisZ2pc2RGIH+FaEuDy0hwukXcC3z7CrW1/dxZBrZBx4/VPHSm0fN2MjiidrRTnd8lZtu3s3vMuOQ4dic+6BOcClcfLU4/wCVQ8UwggEVBwVp/wBRZ/p/+lbt23/qPzX70+GjoxsxFDkjpbyHC4AXYkCqZpb2gC7ejAkJ0uJJxKiui8vJHuTHZYxnrFO3JdKMEfbFoMDmmuBw1teHgxgKdy97vXStJialPddxMLp2/H99y6dnxLp2/Gm2gdQGU9wbQmJRqUzCmstVp0bes777FaaI143HIrpHWexbC83J2P381a6HO1ZmRuUQrHRS+vVG9dIGbFi287N31+wrPQ/eebzjnuQ0cbymMu5+wdGa5xJmQf8ACKuyINeado7rPasjzacF09mavZDm5R9+Kuvt8dhm7MplmGCGiE10plldc4j3suO/8EsBIJAJGoj/AEX/2gAIAQIBAT8B9lrCV0R4K4d34M1AxJy+8kLMDGqLkJ3KSMlMpwAxAR9gz7uOSZZ4Xu4KztWm0tAPdDRHfKAlQmK0tGjPur8kbQZf4VpahgvOMDerK0vycp2aESI48fYAIqjbXQScBVfs94LrZxbBdBpxkoWlKUG858vvsVy98TuJNO4QF0B4d62m+7IV0Pwody0oUAh03tm6bpnnylWAMND8c0+yjDUEbWi060ht34vlmv2RU2k4ADzTG36nDIap1Wln7wxCtNoB3eoM47MYRWd8/RTx1t01jbS4aEb8DO471pmiG0MsdHPBaDorrJtoXEVgUTXRdEYhAbT+RTRETTjvTW370oG7dGKytOa0rSnE3LFt8ik+63mfi4KzBIF6Jiu6dWk2hbd2gwE7TjkBl2qGWw9147CmsuU3dqHUdz9EzAcgujFdrHihZt+LDijZtOaFF/5ERQgbO7gtGtXOLmuLXXfeb57jrFqLAF1obt8zdAw4Uz3rSf2g17HBhcDSuGfeho7SCTpQwnOeFDnQ0EnBBmjO2ekM/HWkHjSophigNHuiXOBI612a0nPHwhGz0YQ6XQRhB7zz3JmjWJ2nWkNtL1yMWAHP/wBeM0QZYkNAcesLzzLRdivCZqM8ldsZB6ctb8IvEmImd01xAyorHS2NFqxz3lpJDHdY3e1aNb2b6WeWIi75DXpTG3HdJ1Yk8PqhnCs9BtbQFzWXgKTI9VZWVuGhv7sxwAAq4Vjhe3iTkSnWVvg3RLO7xIPnwXQ6QetozC2IDZEDdnghZWo/7RlTWrMN3eM1GkUvaM27uv5U3vg4Zq00G12n9FdbU4iAO9RC0FjG2bblZxOc69J0fpgGlxAzjNM/ZNnuce3/AAtHsxYTdzxEq6HVbQ7k21ydRSnWgHFXZq8wNy0iLVtzBvDNO/Zlmc3d/wBFo2i9BMOJByO/2OkICtmuc0hjrpOe4Z9qsxdAEkxmcSr4dR3erhyNCpDOJVq4kEzB3nAKwtC8SYkGNmrTxHBF0xw/BnVa2XSXZwBkgiQaFAAUAgbh/of/2gAIAQEBBj8C/wBjlxhRZbPHP0Va9g+i2mjxHqsx4rrjtoqGf9DJoFDKnf8AT1UuPs0KxXWPf6yq17PSFVvcfVEtyx/EIbliTv8ANY09nFY+zNrsj4fe7dyusaGj8CXGFIVTXco90AnuH3jrr7fyU9VvxHy3rZEu+I4/hbcdqu2VAqlOtKbbS1tfFEbtXH2Zim80Hius3v8Aomi0AcMuB5a4xJTcgK/gTfLaRvC2S13h81tWbh2T8k2XbQBgdtAiTmgpMNG8/cqku8AtmwniZ8yvybHwX5DGn4pkDsk17FJtA7vC2mU34hS03T4eqYX9aK6r7XU3I8FtOAUC0b3+zdca8KwuuBzp89ROqkt5H1lGNp3gPqrzjs7z5BSYneau7Pothk8XeixDeTR5yvzD3D0VYdzHooeLniFeZsneMCoPaMirzf8AC60NGW/USWycuB1dE81907+GuG9YjGOqN/PcFu+fad6hwvUkbp1RqDR13DuG9XndQf3FXLPreDVJMnf7VKtzaqdhzaVDsMHDz1SVwO9SCWjMem5NYLNuyL0wOQ9ddj/M4jwXSEkbwM1DGxq5V8goXMxyA+iAbjg311YHu1TdMb411B7tVeo7H1QtBlQ8slGbKdmSgkScjrtH3pNp4RrYSSOjMiNQc0/w+G/ig9qz63cBgj+nxNVand5n6Ij4YHnqj4NnwTbNwoye2koFrLw+SddgSOrInGtEHnrOryCuQf5SeCH6PM6q/C4f8cE8cAnfA2hPAepXyCkeyI71deMe4osxs39Q7nbj2KrU9zZnnxVp/T5p0iRI4ZBN6OuUz8PDzT/1eSd0fWBkdwVy1HRuzzHenPaIcBNM1TNlO5UmfFbUmMQfkm9HiKY4Z9vNH+vzVpGNyiuN2nnHnvKl59VATWtF1g6xOBGuAJ36sO5RN5vHEarTl5q0/p81adnyGoC9Dj1qOxTbQHJ141xyW3FMCRj98UWWZvF1JyAVy0wGBV/ZvcBVF0XfvPUf6/NO/T5qiLolV2T7FoXT1j3LZKJieCnBwxG7VacvNWn9PmrTs+Q1YLA9ywPcsD3LA9ywOs8n+ad+nz1wMcrqHIa6pgs2gGdoxlqpqg15qlOVFNTjUYU49i3YCu9zQ7zWfE5DmjwJHciOWe8kR4KP5rvIxKDt4B70QTG1dqcSRNFvMtEfrNEDGKcBMCnCcxH0RcNnfH0Q2prHjCICm7X2a41WCy7k68ZiER0hDHSeqJHCfoqyKlxdLZktu0AovzLTM4jPHLNCKVE1OAAGHJoRMuF7EB0A5KTPK8QMIw5IAYUmZLjDi4eM1Xv/APM5eiFzC7c96nGiaL2cucSZOHor0v31cYoZHYCgxtG788ZpxRhxJfEucai7hECqJvur1urWs7v8KRiJPjKyVWqcPZ46n8xr6jnDK6YrxqEYbU3TMiJugEQeI7sE9oaHhrmnrCBDpieMZp3HDabs15Yx2ZoF4AIuZzN29J8cFdDWmXOd1gC696FPc544TEitdqAJ7EbSA1zrgykwDlxkUxX5USQ7rCJAjb3hOdcFnQZt35VAwyKaTQkDU7lqvHDL2brGzZihPnrdvMQMF1D3q6dg5ZypaL53YKDZwef0X5f930X5f930X5Y711P7l1P7vovy/wC76L8v+76KllTMk0+SLnOXVPgjiJwnPVGY9kwImp5rArDxWLfH0VXNcO2e9SKs37uau2tR8Wfap7nBVq34h5+zAV61p/L6q6McmD7ot5yaMB971QNJ3k07lJgnmur8lIaacFPtXnYKjHeCBiOGq9ZUPw5dm5RhvacPviowd8J8t6vWVD8OX0UOEHVSjfiP3VT3vKu2VB8WfYrx2Wn3jieSho7czqia7vwXQBdZgJx49qDmi4AesdUDrLbxUOHbmFI2m/EMRzUWu0Piz+qycMiFLjfGQ9Vdxd8I89yjHc0YD73lXrTadu90euqh1fvDSePD6JroiQDH4Fk5oJDpY7liDrBio9i9Z7Dt3un0WbTuyPqoaLm8jHs3K87Yb4n73qGCPPVVG4TF2u7VBEj/AEMPEhXuvunL2Hh3ZyWyI/3n/9oACAEBAgE/If8Aw45zzl6GXtUkEN8L7XHq1n0OU9pUX6D+imW9D2M+lYgO73VjToR9v+EBQDKsFT3XP6/aHRpohXdn70IKfAmprMB0awP371g/Me0FaI6h+1E4+4eg/dSgkwDGuMKfyNwGUYUMgF10xq0jkaP6MHq8+C18lCda3yt4p5B4GadgCrgLr0Kg342XVj1PSi4DofvVeX+CEAzF96MiSOEoBuDdjq6e/FMettsvJbW8bOKdus/3fwpv0KTCIqKNSVbqAb4pOButyoEHCezPs5onqFx/BweEJibv8E+taAl7GaIxQWt8/HnSUzex2qygBGCzmG1oPOisZUPUqa9QOXp+AUVY0OB50PStZ559oUbw+LpkwuzqRrQR4OkHACgxEiTr0/gnllsRJeb4dd69+GXlZ61jw3seciolSRht2Wsus1qIStSJ4nzpyQjXg7GXYajsn3D3pfar2I2YeYFa7pW+3zQLfkvWfD/VeYhfk969lz1ChywxKvY4etKIOnRuMaaxE+AcwAXi232atkQuHymmwdSQXSnxBcED3/Gdl1g8zasf0l9qKEAlxw1wIUxhMl+9CEOk5jG1AgINrw9XR8waGtTznmve6tqJQtF26PhWB1xHov61g/uGpRULIi6HrD2q9hb/ALcncqyhbl3rBbuVAiPJ9z586AJZyarZp8WUszyXaiDGrLy1HEJB7ms6EeeKe1WcrX+pztv1z4XDClmQbPKVty7atAgLA3k5citV7WrVbJNDc6YnwtDrn2PntWt1jt/lBsh9CH4VbK5YfU4Nd8b1iJJC/o1eNNdqbObKu/lcyTJh6bPPnRFWf1F/Zr5UwtS6LQe5xSG5edeKYYjvUhjcB7jQyciG4mpq9XSls0cW7wus5HTxjtom1vtjvV1KCwJGsxOIKhEPGXq5agTSvwl1bPvQg7LeUH7qYfE+/AnrVgtke0Z7PdpZu3WhbjHV8VlBOolCQXYSecRVqYY3hjzxRekgEuBRPpSZCdSKQJYDjt2a8UYq8OVZdm3er3yfs+Hajx+BAns+IS5hnRK33bxa4YZdtny8IpNkex16ad63WEpqJk7NSk5SbYOXYKBIZgK7Iwo97ad6aKlgh3Jer4NKIsF5mAzREHO2r+9X5NDFghwPxTIr9iH9yfeiiI7nUwG1rtQVIKgIXUalpjivSvAnS/8AdS9Cl2y3k/3Rlq8CzBzJHnQodoDMFEcT+OQwywk6UuNbCP0PsVPVXOwZ5nB1jersS7lnzKK2yXU5A+k1qdvdTYg0nB1NKtOMCYwLDlM9UV9XjTUEkwaTZS0VImcXavCbdaFM9KwBmTGMNGE/uraERmwBJLEbzRM4oQzZvJuUDZN/E9V3VJT0FW8fWTb1oGec4urP6CnrSc6/AqBNvO9MuuQSrN+MGs8eMSy+IaeGRi72f1V/bSGDF9fD0T2V6Gj1HgrEkG4xh0TyqyTbVmgsTY0KVQWtoGc5zpRMAEgRqOrFrUdmMWTBshfo0+C1rO/T3iiNIbRqxryqa9JV6X7KnYBOeetRBIYNJd+KGQ4HE8P4JJJUmNdyP3UiXDRIachMFBljTvTKEiM/D08FHQeyn5NL8ylfZrkeTX+4+K/1nxX+s+K/2HxX+A09HwKpLy/s8HnFTEo8BZfbyoILMkk5mPEbAJzejZcIAczwkYBLLBErl60BAYtpUxdLpcPZrTSez9KS2AoohyTMs4UXm9KYSAC92PRWosvwJLKbWvjFb3vuYDPk0ErgU4L3ILPShEuWD0kft96S9FomYhMVcsECAiT6qCRcHjIgZdZoz1GmBSVJeLXqzMtTYQ3E+YKmIEAkYYW27NEUgzTwlpORqVK8YzE3qIgAdU7/AItFdK7clj0rCk6vx80PEPrdqWXkFgzO1HlhYuqN1nLbYRSG5nCSADTgWZxUe5YKHPbeZoIbci2BEIZyEhvS41w7bI5IOaZZOjUCzcQ70ktQrasEGcrkr7VNeZTm/NhrkWNihzjMhkDfaIZqwEpMPWQYRjAtotNAiQyQUrQnYU8MkJawC7EhlhkDN6AFMNtVKASNJ4m1Wze24lEQWDkI2WKmiYdd1Y9Ws8Psn7pfgfmo6DLRz+MOTD1oRNY/TZpVNRgKhY8gWYxEyZp2UzpwmE+zKKJgAgepBRhcN8VFcTvaw2LcAZldSxaxMCVjGPVxSoIAklJsJZuM5isGFgJqAlMwmCZOtOgJcbq2RErgpimQmDE9wAm5sY61a3ilWWE5ADaCYKQhIk2UFppeY8NsPBvz0/G43XDT2RODLV+10602S3WiIiUuCUTq2njWr2ZzJAT0q5JNaBbaQ7b1ZaNb6WEnrFMqQyMUrwKOJ5qf7n4rh+b4rj+bxQBiGvskf3eCooocXXQL5a0f70QIhRYu4hnvjnw3fj8zf8ZOEtgidz5VOkY0t8xWlzqP1NZ8O6pHBTewbEMcMnSoAK49jZw69aSM2EzH7HOd5obYyY8+epw0vI28HZp7c/iiAVcBdaaFloc92nQ86DgJND57PpNBpluIcftUc1m2B4heObaxV2DdRrJvsr90am+TytUNBJ0bJx+SB4HmugG9NwucXl5U7CaTKJOGLUAhJHJUjBvcur2Y6U6E379206PWjdtfW9g+pUpBvM+n0dKVMLR8FrdzB23dPOkdshiz8BwUs+UZd0OOrfik7t03OibvVt1q2Fur9R+nhpK2brxvGY/htQPfSMDeEHSKSwExWtoGv2Xw0QosbU47PhzzVyLYW6D+sVm4b+wC51LdKhpttj12evWhbd8oeHI8eZTpYN8g+XoURCDLWo6sD14o7c+Bz0RkGb6LutuKAS1NwMZ48LoaS7tI9CU7cji0U/gh1QJgs2BDN+3i8A4Hb8J6D6CNXJ5V381c/YclAyW3krq0evNQMi3l9Mfd61EaNd1uuXwQMY5qZXSQhukwv3bwEhJkblr/APDD76xyOR6U9UqdOO3C8v4BKM2aA+zUiDLO71c/+z//2gAMAwECAgIDAgAAEABAAECigxQAAAAECCQun4B1y4AABTCGIAOeR8wAAGlbyLOf7gLaQBN4jlAOGCPBYQAhHiKDBC79lLwHlq8o0/bpJNkAAqoJuyiBJSf+QACnGqpuz7lBbCAAjIsMrfo+RSwAEFdMaBmpSyRAAAAAIECYMAyMAAAIEAAEMAEAMAP/2gAIAQMCAT8Q/G3KdBuu2hywUj1WqtBPssvKDQz/AAIIxq7uACVWgC5tVoHnH+vV0VqrTeVu8y3WsmDs/FC2OCR71DHvS/ZUqFbygdUr1oIEpasRPb8JRCBnB14rzABbuXesDhoSTZcTLA8gYLFETItzz0DVztXeXLTZUVdA4Vf1QntT3zIto6p3cedAwADahz+E6vfIDJjueZUi8ONT73q2mARZwJ60RkwTsze7TnHdahPoBumv71H0doa1ZcTq70GbBqHX++1JiQgpevSrQxcmGluPWrZE5GJ2Zw+GS90E7SxUSYkuTA+ulTF+nT7vWRMOaTRgQpd0n7bYorIm6pvPNO43xpv0pUmF5iv7qD9dM1J1N4dtvuo1MrcYsmo89qmEZc4hsddvAxCSbdKITYkGL5DpvQyrRNCD3WFO2476SUzgQJYJgjpb90pQwhSZjEdnWpzaDuIvfVwFRnbLeEY5TNW7TTek7Fs2akzVc6v0tPMHsAKJAFVAW72apcHhBGgzOyPmpGbDzp0YErjv9K9Q9qI2/wDVWgVrRPfrr1rFACtnzTdOrEkY8qjlcltF2vJfqoWQZRZjHakVSQFnP78cq/BSiGZexa+9ZTHe3hP2avUvg6fYoEu+q1f0CPFYUophBconJOpaaEA6fB9aAI9AbT50Xlr/AHD4J9P+V9Xvissbx/VIglgTdpQJtRAbsvPjMRg4o2Yl0W/orW4X1zz04rWnt+1QDdV7vZ/TelpEhMjmr+6rXofvFfpKDl1UvK8rR0felaHzD4q4yHT8FSuDfOsHQMUFLMUiAg2cp60pYd06fe9dykuX9+yt52uPn72qLAe/LvUVbWUsyMULZiK6Nw6/w48IKXPCSOPWgjFv+H//2gAIAQICAT8Q/HAlt3FOgrvHvFI6/Kfb+HAjIgZgyugLXUJQmrzc20/v28FLFHIp3ut/ev6oe1Q0sfgUJCeqUnkLx0pYUZgnBOt9vXwENGe4p8BCLnUunUlHettfrTfrTTljnHK8FJZQYJTAViDqJw/hYg9YrSCq7VPglCfaJw+9nigCkaTwn1+yQARIsiQAEpmTRqWk4ojPkE72CoMqfDLE1gVZ2bXg380R50TXFpL0tBGCob1NTf6n91y3FMuGhuG7ERaPNXPwDFylmMFsRMfsRLYrsivpD4aRESocJEHFYFlRf1eovmjHgPqKxwUWoDKLgLxN4nHhYdgUMCYDaYxLgmtBw5sz+n1rDzwWzu6eGFWZVCwoOTb3qAArTrq/MoZRlvFPHY37M6DwUGySbNYq2WPad7WnzGyOIJvORxWy3E2NyC2DAdVFehP0Y6FWQUyegKMrOX009r3UIcSA5En1TKj5J0oewKLFtXUMsuzyVMAkcGHd2oKctsfEeKggXDXYm23XSjKLpxNv6qbmpC2kOssJXSnkQ8zqB/FGqlrrdexFoDR0dTTMdGKUISKULBnWap2jEaeNyJyITtlZsdM1mEHV+NNr98+tZDQgoFLblt4EGoPudq0R7KBDfe1bcJ9x+FgooEYmTcuOiY586WapCaYtV3oqCG1RouvUMsFvqRWdgJVhq7p7MlRB/CGEDZ8DhQ27DBDcwsmSTFGgAwEB2P8Ah//aAAgBAQIBPxD/AMPZ7sruxXOA09wk/UH2qRs/aX3FNjqv2AetaiO1QQlw+iIetFydv76f+ESYyMBytqBCbD/c9hRrFckRtOhwcHhgqNBr1B0/dagPIT5keqoCzNJig93+9fYV65qUwEbEElYLAw88fxrFFTNMsdh11w3FXuB0R0fNpZmZXXWpGC7xeoWnc/qvgJX+BpMO8FZHqHgi0WI8CUOgSr0qXTIfvQOClo1g4l3WRqiu/wDAIeQHUtAJXsYvQUDSiROGk4sgD9L6CoboF82FQqS2yy8perWnWWn7ZaIwHA/fgu1OqOjBCVmoBkjePxh5K5Id0J9TFEklCI+4Bx0nmfBMMaBq/wAF5m+Aa1950rmtb7n2vrI49D2Pp3rESd8s3kqixmwtkhp5brFR9pLy/NQZy1HglFPXCXYMHzUayNj3B6qvQNsM3CeZBQAAQFg2Dwc19D03X/at207Kzb1c20/ghZ8wmGhCfQOKwB8PyymbhGlfWtaEzdD/AEMNXuCoa6Ku672iuaQledTuxCnvugZu630nFQvNKgQf3c79B2OSv6dqLs/AP1feKlmAT6BfhSfFBSKAqkkVyfDpFt7yL50lrV7KN+YDzGrQLAllEhtNJTqJIroEJfxs2GX72LcnbMXioOU29SD1U4AAQZEbiJZErtAdcHrV7S6u5oGubm5TbPtU8H9sMmEux6fD3R1aV/h0UX2aAqfrrvmNYBNveUCVNHzM/Nqh1u3xx6DzUsD7F7sOr1pmwZRndvsKTPLCdSG565K0iUzM58gPaiyd5m6mr2Aqy0BTzZ6ibWUFyk9e9NsoRcGvtM9FvE4BkUoMOvJA0m8QZMrbv0kKY4GZa3fNSydMUEAFgwVeK9/0b0LgPSkUdWwPsDTl0pafzwWaQWEtAW4saIcY+YzM7Mn9bBAaH5Hr2uus+3Z0NagQw8gPTTd1Fq8GfoMmtARgAQaq5falJTMg5YxV6qSQ8mpYInUSptSs/MhudQaUlBc+m5v6hfHW2JAJbBrMDypvCPHrOcwyI2zW9R9Tu8t1aBFgKQcv0M/bRSmr3fzVGh/TF6igizipHcj5lSpRQqrKrdV1Vy0GImEUe5SJv+Lh5hX+JhNe5X0/HD3UFACrYC69Cs+HQugZPanodzCKO8UJXEen2+7xWmM19I9lVlZ83fomgJ6yyEYtkv4slY2hiCmS9rEAPFj8AgkwSNrMeF2BWkW99PKW5BgevZI6vnxRF5I4GDJ7ivsMDGDHapK9npmHCvoJ39E8IQZ2ChkG2a5samNoPqKYBkJtpNlOC1FRsaAkIg8mL089mq3mA+KwBsoRm6telE+KvmKJHYovmAsNAfjdYn0FsrQsFzgQdA3aUSTm+R1HkbfisM10QLyOXtQlPJF7tvVVwg00nYKjMSjvP1hXvNHsHphI2aA6pclOt3leH/dSUjSbgIG4P2ngTEb8bLxAuQk09sLNOk3Th3qErNAdMDLKjJmMj06WnGONEjoVBfM+PB+igLh+t3u9B7eFjsGhOLd1ME5SX11aeqHV+q+3MbUFYSW6pWVWjHxFY9ZocGSRU8RtDvL26plxBSCQkjpU8g3J8j9KicSh0gwByCaPjo+m38YhIwH/AAQnCunH5z7QF6MXmYz9gskeVV14IlNyEljDnfVaDJ3TBoDs1829ti1d1QkoAGLBML4wQXiaaKmOsMwRKC6dVletM+RS9cQKMDV7U+yMEl/05h/DXAMl3VcvVTSGZdFuaPZqAkcAokE2nAmoQG5zJLkhM8MyeH2DemT69/A3EsJ2ak+t6UN461Tk61Bn6XFSMh2aTU3iqZIjYwZnEazpFPcCyZvj3qlVFbAZnmc+JclaAHk1N3GEOi4uvQPC0HaI1IiJWrlpX5UuCsxnNTCZJnWE2HyopYxMEtpt31rYgVCxQNTVp2AOFK/EXHG6rimQRFiL3zVWChwGw3D5N6AE8dWGr6Ub4UDGNJMDZnNpjus0So5xgEiWayQWqCS7aMVz4IgG2EexGaTChDogqBuaUEHw+eoDuVQN6BWhTwyEXJhBUyhImudiy8q4IjZQo4DyWeJqwTl2OKfD8VqZ7XJex3qeEDefSibn05e5RhigMUCfMUojFI2NHIxyElTnGm6wIXCr8ijcVgxHNqMtS+a21/VBGt95sgWPKQlOaSw6vEWmyrg9ktgSvRcpeZUT8BFdBcXtn/UFr1OON7eXJqqIg/GCWkXuvdWlYFWzfZkaAoFwxG9IJXPQ0ZBeLMQ/UIWWrzyAf15ZzUd96aVgWvvoP3WGpmyA5hfxlcNb9PirIkJkdKs8MVpGWGuqzRBwQdVEfv6ZDpdVD15ldbQqrvenU4lQJJi/ci18wpraZVCv8oDRixETR6F2i7wOTZpcML/HSBZElI8NDvVgHkaWUvhxDcu40p19C0oYrRgumvdw036Z/BYVQ2VMZaB0S9qB83Y7/Ay0giQquq1fm5gEEN+so2XrroXqDTVlqndCxxHRnK3l4U5Oidyn8jCyOSn+g8OhqOR+GyH0KvUps3AkXm+oOlbdDvraf2YpyPNHxSGIsDoJi5hChtQzNgeidmHz1/FZPV7iAYssCk/Dl8I6wXrF9D/BVg0yAj3gPjFFTFt/cOhRNXhI8c8WpfvXBY4w7B0pltQfIf8AjxTU0/B4Eo2AutcmFF3T+i9MNGEgabeVu6KD4loPZNP7rpQmnPqiSO4aXqhm69QtsYrMKmgcpuCaq6yUQ8HMCjVDDI2/LB5oF3dWX9tpaCzRGQngtETElUu4ZGsNIBARARHIjZK30hSPeHKqy5WJ+U29FWJlwvVL5FE9Mt9R6qsrezh6mibJJU0MbvZf3+Q3FO9N8bHX6jNbtI+sb6YZqbCF53DkNRevP+5b0IGh4eTrM8dQtMR/DDg2fpIBDMkTzKtgaKu5XnDseG6zJeDYU1lwUmIJuMuiBY6PerhY+5fdK1KaZngKbOgajjsb3T+tU/NYH1CaGjsIF058dio6wiLw+gOykXZ0/DA6nfSrBXA1vR8zoaqwZLAGV2ChFMoA3WyZPCRMb51vL5nZs7IoCISkN844/gvZ8qqYHqVp4pEw2ry+64b+KTVxhuwu9HsO+qkwf0wXvA3K32CUcn7Pe2ok/wC6fCUJWilneO517QeD9ROWMetThj3sofZeDeIkMSQJGzCD/wAK5oxOXZdwiouLITBpYQ9roH4Ma5BdAjXl7pofIZB5hK7v/RBM6v8A4P8A/9k="
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Changa:wght@400;600;800&display=swap');\nbody{font-family:Changa,Cairo,sans-serif;background:#f4f5f2;color:#1f2429}\n.nav{background:#171a1f;border-bottom:2px solid #a3e635;box-shadow:none}\n.logo{color:#fff;font-size:1.05rem}\n.logo small{color:#a3e635}\n.nav a{color:#c9f57f;font-size:.82rem}\n.hero{background:#2b2f36;color:#fff;padding:26px 18px 30px;text-align:start}\n.hero:before{content:\"\";position:absolute;inset:auto -30px -40px auto;width:180px;height:180px;background:#a3e63522;transform:rotate(45deg)}\n.hero .lg{width:88px;border-radius:4px;background:#fff;padding:6px;margin:0 0 12px}\n.hero .wm{font-size:1.7rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#cfd6db;font-size:.92rem}\n.hero .btn{background:#a3e635;color:#1f2429;border-radius:6px}\n.hero .btn.o{background:transparent;border:1px solid #a3e635;color:#a3e635;border-radius:6px}\n.chips{justify-content:flex-start}\n.chips span{border-radius:4px;border-color:#a3e63555;color:#d9f7a4;background:#ffffff08;font-size:.76rem}\nh2.s{border:0;padding:0;color:#1f2429;font-size:1.08rem}\nh2.s:before{content:\"\";display:inline-block;width:10px;height:10px;background:#a3e635;margin-inline-end:8px;transform:rotate(45deg)}\n.pc{background:#2b2f36;color:#e8edf0;border-radius:10px;box-shadow:0 8px 20px #171a1f1f;padding:16px;border-inline-start:4px solid #a3e635}\n.pc h3{color:#a3e635;font-size:1.1rem}\n.pc .tg{color:#cfd6db}\n.pc summary{background:#a3e635;color:#1f2429;border-radius:4px}\n.pc ul{color:#dfe6ea}\n.pc img{display:none}\n.pt{background:#fff;border-inline-start:4px solid #a3e635;border-radius:6px;box-shadow:none}\n.pt b{color:#1f2429}\n.contact{background:#171a1f;border-radius:10px;border-bottom:4px solid #a3e635}\n.bar{background:#171a1f}\n.bar .a{background:#a3e635;color:#1f2429}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#ct{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ ISC Academy ولا معتمد منه.\";font-size:.82rem}\n"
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
