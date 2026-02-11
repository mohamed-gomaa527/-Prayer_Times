const cityTitle = document.getElementById("city-title")
const citySelect = document.getElementById("city-select")
const currentDate = document.getElementById("current-date")
const prayerTimeIds = ["Fajr" , "Sunrise" , "Dhuhr" , "Asr" , "Maghrib" , "Isha"]

function formatDateArabic (Date) {
    return Date.toLocaleDateString('ar-EG' , {
        weekday: 'long' , year: 'numeric' , month: 'long' , day: 'numeric'
    })
}

async function fetchPrayerTimes (city){
    cityTitle.textContent = `مواقيت الصلاة - ${citySelect.options[citySelect.selectedIndex].text}`
    const today = new Date()
    currentDate.textContent = formatDateArabic(today)

    const day = today.getDate()
    const month = today.getMonth() + 1
    const year = today.getFullYear()

    try{
        const response = await fetch(`https://api.aladhan.com/v1/timingsByCity/${day}-${month}-${year}?city=${city}&country=Egypt&method=5`)
        const data = await response.json()
        if (data.code == 200 && data.data){
            const timings = data.data.timings
            prayerTimeIds.forEach(id => {
                document.getElementById(id).textContent = timings[id]
            })
        }
        else {
            alert("فشل في جلب مواقيت الصلاه")
        }
    }
    catch(error){
        alert("خطا اثناء جلب مواقيت الصلاه")
        console.error(error)
    }
}
citySelect.addEventListener ('change' , () => {
    fetchPrayerTimes(citySelect.value)
})
fetchPrayerTimes(citySelect.value)