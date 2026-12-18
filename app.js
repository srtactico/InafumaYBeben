/* SOURCE ORIGIN: players_db.js (merged before app.js to preserve load order). */
const PLAYERS_DB = [
    { id: 101, name: "Lionel Messi", pos: "DEL", pac: 80, sho: 93, pas: 94, def: 30, phy: 65, rep: 5000, priceBasic: 150000000, pricePrem: 12000, img: "https://us-tuna-sounds-images.voicemod.net/f0a3dd8a-eea8-4f46-9e4b-26637d97899c-1682820619597.jpeg" },
    { id: 102, name: "Cristiano Ronaldo", pos: "DEL", pac: 82, sho: 95, pas: 80, def: 35, phy: 85, rep: 5000, priceBasic: 140000000, pricePrem: 11000, img: "https://i.pinimg.com/236x/fc/16/9c/fc169c4de125f69c56bf67c9ef03d931.jpg" },
    { id: 103, name: "Kylian Mbappé", pos: "DEL", pac: 99, sho: 92, pas: 85, def: 35, phy: 78, rep: 4500, priceBasic: 135000000, pricePrem: 10000, img: "https://pbs.twimg.com/media/FUMiCSJXEAAHdvH.jpg" },
    { id: 201, name: "Kevin De Bruyne", pos: "MED", pac: 72, sho: 85, pas: 98, def: 65, phy: 75, rep: 4800, priceBasic: 110000000, pricePrem: 9000, img: "https://i.redd.it/ekbnqb2za2y51.jpg" },
    { id: 301, name: "Virgil van Dijk", pos: "DEF", pac: 78, sho: 60, pas: 75, def: 95, phy: 90, rep: 4500, priceBasic: 95000000, pricePrem: 7800, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGWdbul4YolKhJhyNFg6s3G57zUScIbryrtw&s" },
    { id: 401, name: "Thibaut Courtois", pos: "POR", sal: 87, par: 93, saq: 84, ref: 92, vel: 84, posi: 94, rep: 4000, priceBasic: 85000000, pricePrem: 6500, img: "https://www.clarin.com/2022/05/28/-h5dvaCni_360x240__1.jpg" },
    { id: 104, name: "Vini", pos: "DEL", pac: 95, sho: 86, pas: 85, def: 30, phy: 70, rep: 3500, priceBasic: 95000000, pricePrem: 7500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt8XM1bPlLnxJiwtXA-dRI0m2_JFiF06AOCw&s" },
    { id: 202, name: "Jude Bellingham", pos: "MED", pac: 82, sho: 85, pas: 88, def: 78, phy: 85, rep: 4500, priceBasic: 105000000, pricePrem: 8500, img: "https://img.asmedia.epimg.net/resizer/v2/A43ZCIYQ45GOPD6RSU4BMQDJKA.jpg?auth=28955647f8c2746ddacbcaef794724da6461afeb5818292923b1c8266be15a5e&width=360" },
    { id: 302, name: "Antonio Rüdiger", pos: "DEF", pac: 85, sho: 40, pas: 70, def: 90, phy: 92, rep: 3500, priceBasic: 75000000, pricePrem: 6000, img: "https://images7.memedroid.com/images/UPLOADED575/652d60841d73b.jpeg" },
    { id: 402, name: "Alisson Becker", pos: "POR", sal: 90, par: 91, saq: 88, ref: 90, vel: 85, posi: 90, rep: 3000, priceBasic: 65000000, pricePrem: 5000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUODxT9kUGcLFOAQG-xYCweQphUsebWt7whg&s" },
    { id: 105, name: "A. Griezmann", pos: "DEL", pac: 80, sho: 85, pas: 88, def: 50, phy: 70, rep: 2000, priceBasic: 55000000, pricePrem: 4500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6Xl8wrodmxAQjKIMaHo8yXTA_1r23KaTsuw&s" },
    { id: 203, name: "Pedri González", pos: "MED", pac: 78, sho: 70, pas: 92, def: 68, phy: 65, rep: 3000, priceBasic: 75000000, pricePrem: 6000, img: "https://esportbase.valenciaplaza.com/wp-content/uploads/2021/08/E8MPi_LWUAY2YvY.jpg" },
    { id: 304, name: "Dani Carvajal", pos: "DEF", pac: 80, sho: 50, pas: 80, def: 82, phy: 80, rep: 800, priceBasic: 20000000, pricePrem: 1500, img: "https://pbs.twimg.com/media/GSeKCF4XMAAILjg.jpg" },
    { id: 403, name: "Unai Simón", pos: "POR", sal: 82, par: 84, saq: 85, ref: 83, vel: 80, posi: 84, rep: 400, priceBasic: 12000000, pricePrem: 900, img: "https://assets.goal.com/images/v3/blt58f6b3a15aac644b/0b605ad106ff7459d79745dd71267d9de5783cb3.png?auto=webp&format=pjpg&width=3840&quality=60" },
    { id: 506, name: "Neymar", pos: "DEL", pac: 88, sho: 90, pas: 90, def: 40, phy: 80, rep: 5000, priceBasic: 135000000, pricePrem: 10500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTaVXm4MJpY-0VUq-dOIU0Bhqa8kXb_0489Q&s" },
    { id: 507, name: "Luis Suarez", pos: "DEL", pac: 85, sho: 88, pas: 85, def: 50, phy: 85, rep: 5000, priceBasic: 130000000, pricePrem: 10000, img: "https://i.pinimg.com/736x/37/04/b0/3704b045926c5754515afcb51bc5cb37.jpg" },
    { id: 106, name: "Joselu", pos: "DEL", pac: 65, sho: 82, pas: 68, def: 40, phy: 82, rep: 800, priceBasic: 5000000, pricePrem: 400, img: "https://estaticos-cdn.prensaiberica.es/clip/916e8357-aa8e-450f-95d7-0fd46b11ccf1_source-aspect-ratio_default_0.jpg" },
    { id: 107, name: "Borja Iglesias", pos: "DEL", pac: 60, sho: 80, pas: 65, def: 35, phy: 85, rep: 500, priceBasic: 4000000, pricePrem: 300, img: "https://static.eldiario.es/clip/dc7c24bc-4e9b-46fa-b0d7-bd9080e2986a_16-9-discover-aspect-ratio_default_1134172.jpg" },
    { id: 108, name: "Hugo Duro", pos: "DEL", pac: 75, sho: 75, pas: 65, def: 40, phy: 75, rep: 500, priceBasic: 3000000, pricePrem: 200, img: "https://image.ondacero.es/clipping/cmsimages02/2024/01/23/BA3CE66A-7976-4522-95D4-3B094E6A5BCB/hugo-duro_103.jpg?crop=600,450,x137,y0&width=1200&height=900&optimize=low&format=webply" },
    { id: 204, name: "Sergi Darder", pos: "MED", pac: 68, sho: 75, pas: 80, def: 70, phy: 70, rep: 600, priceBasic: 4000000, pricePrem: 300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEyOd-ScVKgWFmy4Uwuf5Q20jDrEOFvmHi4w&s" },
    { id: 205, name: "Isco Alarcón", pos: "MED", pac: 62, sho: 78, pas: 85, def: 45, phy: 60, rep: 700, priceBasic: 5000000, pricePrem: 400, img: "https://www.mundodeportivo.com/files/og_thumbnail/uploads/2021/01/20/60e70648d9fe5.jpeg" },
    { id: 206, name: "Pepelu", pos: "MED", pac: 60, sho: 65, pas: 78, def: 75, phy: 75, rep: 600, priceBasic: 2500000, pricePrem: 150, img: "https://www.valenciacf.com/public/Image/2023/12/nr30b5l0gsuquemyeyxbqsuc2g74drmjrmwvgont4jasseos8edirodhdhuwssn8.jpg" },
    { id: 207, name: "Óscar Trejo", pos: "MED", pac: 65, sho: 70, pas: 78, def: 50, phy: 60, rep: 500, priceBasic: 1500000, pricePrem: 100, img: "https://killerasturias.com/sites/default/files/2021-12/trejo.jpeg" },
    { id: 305, name: "Pau Cubarsí", pos: "DEF", pac: 75, sho: 40, pas: 78, def: 80, phy: 75, rep: 800, priceBasic: 8000000, pricePrem: 600, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHJk1Gw8cjNu4w5mlv3kCZFNJi3wZhCeMj8g&s" },
    { id: 306, name: "David García", pos: "DEF", pac: 65, sho: 45, pas: 60, def: 82, phy: 85, rep: 400, priceBasic: 4500000, pricePrem: 350, img: "https://img.a.transfermarkt.technology/portrait/big/298589-1740664950.jpg?lm=1" },
    { id: 307, name: "Pablo Maffeo", pos: "DEF", pac: 82, sho: 55, pas: 70, def: 75, phy: 78, rep: 550, priceBasic: 2500000, pricePrem: 200, img: "https://i.pinimg.com/474x/16/3c/ff/163cffab021629302f8314665c2c1582.jpg" },
    { id: 308, name: "Jesús Navas", pos: "DEF", pac: 75, sho: 60, pas: 80, def: 70, phy: 60, rep: 600, priceBasic: 1500000, pricePrem: 100, img: "https://pbs.twimg.com/media/Fwgt6PSXwAEvYWv.jpg" },
    { id: 309, name: "Harry Maguire", pos: "DEF", pac: 48, sho: 50, pas: 65, def: 78, phy: 85, rep: 800, priceBasic: 2000000, pricePrem: 150, img: "https://pics.craiyon.com/2023-09-13/fd5957a5268b45d4b5b0640c78980701.webp" },
    { id: 404, name: "David Soria", pos: "POR", sal: 78, par: 82, saq: 76, ref: 81, vel: 79, posi: 84, rep: 650, priceBasic: 3000000, pricePrem: 200, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRE2H0vymmNHD9tmRyLPodRo7GwSRBne7pUg&s" },
    { id: 405, name: "P. Gazzaniga", pos: "POR", sal: 80, par: 83, saq: 78, ref: 82, vel: 79, posi: 84, rep: 400, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/736x/a3/97/b5/a397b5f830894abb925a36ae74652e35.jpg" },
    { id: 601, name: "Ximo Navarro", pos: "DEF", pac: 74, sho: 55, pas: 62, def: 70, phy: 72, rep: 400, priceBasic: 2000000, pricePrem: 150, img: "https://pbs.twimg.com/media/G61mZWUXMAAC_RV.jpg" },
    { id: 602, name: "Arnau Comas", pos: "DEF", pac: 68, sho: 34, pas: 55, def: 68, phy: 72, rep: 400, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTSykN3Bo3xa42HvnRRxbZTyCiUGkYYDBTGQ&s" },
    { id: 603, name: "Julian Alvarez", pos: "DEL", pac: 86, sho: 88, pas: 82, def: 58, phy: 80, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://fotos.perfil.com//2024/08/12/900/0/meme-julian-1852788.jpg" },
    { id: 604, name: "G. Donnarumma", pos: "POR", sal: 85, par: 89, saq: 82, ref: 90, vel: 84, posi: 92, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhXZqkSPTOqr5S0Vk7--yubJNZCF-SQU7vmg&s" },
    { id: 605, name: "David Raya", pos: "POR", sal: 90, par: 86, saq: 89, ref: 85, vel: 84, posi: 88, rep: 1000, priceBasic: 2000000, pricePrem: 150, img: "https://pbs.twimg.com/media/GxRQV1cXIAMBRVr.jpg" },
    { id: 606, name: "Dibu Martinez", pos: "POR", sal: 86, par: 92, saq: 84, ref: 90, vel: 83, posi: 93, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://fastly.restofworld.org/uploads/2023/04/Meme-2-scaled.jpg?width=800&dpr=2&crop=16:9" },
    { id: 607, name: "Diogo Costa", pos: "POR", sal: 84, par: 87, saq: 82, ref: 86, vel: 83, posi: 88, rep: 1700, priceBasic: 2000000, pricePrem: 150, img: "https://img.iol.pt/image/id/66846a39d34ebf9bbb3f59cc/" },
    { id: 608, name: "Iker Casillas", pos: "POR", sal: 89, par: 93, saq: 82, ref: 95, vel: 90, posi: 97, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/736x/6d/b3/50/6db3509b016a26789e3825a9da183acf.jpg" },
    { id: 609, name: "Buffon", pos: "POR", sal: 90, par: 95, saq: 84, ref: 93, vel: 87, posi: 97, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCawnsEmsDOD-7UAN_XKWACheyi7RCdPT8yg&s" },
    { id: 610, name: "D. Maradona", pos: "MED", pac: 92, sho: 96, pas: 97, def: 42, phy: 75, rep: 5000, priceBasic: 2000000, pricePrem: 150, img: "https://images3.memedroid.com/images/UPLOADED166/5fbe899a8ba4c.jpeg" },
    { id: 611, name: "Pele", pos: "DEL", pac: 96, sho: 96, pas: 94, def: 60, phy: 78, rep: 5000, priceBasic: 2000000, pricePrem: 150, img: "https://imgcdn.stablediffusionweb.com/2024/11/15/1c9b5037-d3ff-4163-8105-b6db827f44a8.jpg" },
    { id: 612, name: "Samuel Eto'o", pos: "DEL", pac: 94, sho: 92, pas: 82, def: 45, phy: 80, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAB-RUzgcKTmaQGj0GSU2Pfoo4TcLgLpBqLQ&s" },
    { id: 613, name: "A. Hakimi", pos: "DEF", pac: 91, sho: 76, pas: 80, def: 78, phy: 79, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://pbs.twimg.com/media/FH3edrtWYAYX_zZ.jpg" },
    { id: 614, name: "M. Cucurella", pos: "DEF", pac: 82, sho: 64, pas: 75, def: 78, phy: 76, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXD9oA8nNKRBVPEXqWMJFM1bB_Seuplqw7xA&s" },
    { id: 615, name: "Nuno Mendes", pos: "DEF", pac: 88, sho: 70, pas: 77, def: 79, phy: 78, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://www.francebleu.fr/pikapi/images/cb910f4d-158e-474c-939c-18dc563d5e15/1200x680?webp=false" },
    { id: 616, name: "Pedro Porro", pos: "DEF", pac: 85, sho: 72, pas: 78, def: 75, phy: 74, rep: 1000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJmvlEqLdo_RCce7P8HotGGl_WC5wvjVtq5A&s" },
    { id: 617, name: "Willian Pancho", pos: "DEF", pac: 76, sho: 40, pas: 62, def: 82, phy: 83, rep: 800, priceBasic: 2000000, pricePrem: 150, img: "https://img.a.transfermarkt.technology/portrait/big/661171-1696508666.jpg?lm=1" },
    { id: 618, name: "Vitinha", pos: "MED", pac: 82, sho: 74, pas: 86, def: 74, phy: 70, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCT13H1TMBGYJ1rMl_35jZqUxr3o_PmmDn0g&s" },
    { id: 619, name: "M. Merino", pos: "MED", pac: 71, sho: 78, pas: 82, def: 82, phy: 84, rep: 1000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5_1m1nTPpKD11pwCMHAqWn6zesv7iup5YAg&s" },
    { id: 620, name: "B. Fernandes", pos: "MED", pac: 75, sho: 86, pas: 89, def: 66, phy: 74, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1pNq4eEDxBqaqFjtuBRtdzaWT-NHWWsau2Q&s" },
    { id: 621, name: "E. Fernandez", pos: "MED", pac: 74, sho: 74, pas: 85, def: 80, phy: 78, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThu830lfg-Hvon71p40_8eLFLN5X4QhCkD9w&s" },
    { id: 622, name: "D. Rice", pos: "MED", pac: 72, sho: 72, pas: 82, def: 87, phy: 86, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShw-iupY_AGXerLPmfcy1bJcrOk-SDYGXRbw&s" },
    { id: 623, name: "Lamine Yamal", pos: "DEL", pac: 90, sho: 80, pas: 82, def: 40, phy: 60, rep: 0, priceBasic: 2000000, pricePrem: 150, img: "https://www.ole.us/2025/10/26/3hcMxXdOM_720x0__1.jpg" },
    { id: 624, name: "Raphinha", pos: "DEL", pac: 88, sho: 82, pas: 80, def: 48, phy: 70, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxwmPw0vkp_b51TfFMkfTn3mCC82APOp42iw&s" },
    { id: 625, name: "M. Salah", pos: "DEL", pac: 89, sho: 88, pas: 86, def: 45, phy: 76, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgFt3Vsmv0QAT3X_BOT1_zNjHetnPPF7p1dA&s" },
    { id: 626, name: "H. Kane", pos: "DEL", pac: 65, sho: 93, pas: 84, def: 49, phy: 82, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ5uQoutLKwD97-lw0wm-p_2ZmSSsAYudeHA&s" },
    { id: 627, name: "E. Haaland", pos: "DEL", pac: 88, sho: 92, pas: 70, def: 45, phy: 88, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/736x/36/0f/24/360f24adf34c1bedcf2a29e8e85788e7.jpg" },
    { id: 628, name: "Lautaro", pos: "DEL", pac: 83, sho: 89, pas: 78, def: 50, phy: 85, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-PXpk7GSC6rXrdXJDrPpMqQhhu4o1GtQGCQ&s" },
    { id: 629, name: "K. Kvaratskhelia", pos: "DEL", pac: 89, sho: 84, pas: 82, def: 45, phy: 72, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://witty-images.s3.amazonaws.com/Z/G/K/703ef693-1f62-4f29-b6da-4da53fb29981-board.jpg" },
    { id: 630, name: "Désiré Doué", pos: "DEL", pac: 88, sho: 80, pas: 78, def: 50, phy: 74, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://media.tenor.com/tSFkSorTlbUAAAAe/dou%C3%A9-d%C3%A9sir%C3%A9.png" },
    { id: 631, name: "Falcao", pos: "DEL", pac: 82, sho: 94, pas: 72, def: 40, phy: 86, rep: 800, priceBasic: 2000000, pricePrem: 150, img: "https://pbs.twimg.com/media/F57dq38WMAAEmcj.jpg" },
    { id: 632, name: "Benzema", pos: "DEL", pac: 82, sho: 92, pas: 87, def: 45, phy: 82, rep: 1000, priceBasic: 2000000, pricePrem: 150, img: "https://media.tycsports.com/files/2022/03/09/400134/benzema-meme-residente-_862x485.jpg?v=1" },
    { id: 633, name: "G. Bale", pos: "DEL", pac: 95, sho: 91, pas: 85, def: 62, phy: 86, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/736x/e9/ff/49/e9ff49d248ac43b973451802b01093c0.jpg" },
    { id: 634, name: "Lewandowski", pos: "DEL", pac: 75, sho: 88, pas: 79, def: 44, phy: 84, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/474x/3f/74/d0/3f74d078c7086bddeba9780da7ed550a.jpg" },
    { id: 635, name: "Szczęsny", pos: "POR", sal: 86, par: 89, saq: 83, ref: 88, vel: 84, posi: 92, rep: 5000, priceBasic: 2000000, pricePrem: 150, img: "https://www.diez.hn/binrepository/465x444/0c0/0d0/none/3014757/VVNE/screenshot-20250305-152209_10084737_20250305165700.jpg" },
    { id: 636, name: "Rodri", pos: "MED", pac: 66, sho: 80, pas: 86, def: 87, phy: 85, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://s1.abcstatics.com/abc/www/multimedia/gente/2024/06/15/rodri-espana-kYNG-U603206132602BCB-1024x512@diario_abc.jpg" },
    { id: 637, name: "O. Dembélé", pos: "DEL", pac: 92, sho: 84, pas: 80, def: 45, phy: 65, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://i.ytimg.com/vi/JFp4iIMjnXk/oardefault.jpg?sqp=-oaymwEiCJwEENAFSFqQAgHyq4qpAxEIARUAAAAAJQAAyEI9AICiQw==&rs=AOn4CLCCQbFaofMRWdfxkdBUpu4KCDzNRA&usqp=CCk" },
    { id: 638, name: "Kepa", pos: "POR", sal: 82, par: 83, saq: 80, ref: 82, vel: 81, posi: 84, rep: 800, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/736x/09/6a/b1/096ab18fd2ee6cd6b22dadb3a067d9ae.jpg" },
    { id: 639, name: "J. Musiala", pos: "MED", pac: 88, sho: 83, pas: 86, def: 62, phy: 70, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://pics.craiyon.com/2023-09-19/999ca101a2a64d088ca1cbef7e92a44b.webp" },
    { id: 640, name: "A. Mac Allister", pos: "MED", pac: 74, sho: 80, pas: 86, def: 72, phy: 78, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://media.themoviedb.org/t/p/w235_and_h235_face/yWz8WZejSBD6u6YZwEB4srTKIXB.jpg" },
    { id: 641, name: "F. Valverde", pos: "MED", pac: 88, sho: 82, pas: 84, def: 80, phy: 82, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://i.redd.it/0tyxnnjccfq81.png" },
    { id: 642, name: "J. Kimmich", pos: "MED", pac: 70, sho: 76, pas: 88, def: 87, phy: 79, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/20180602_FIFA_Friendly_Match_Austria_vs._Germany_Joshua_Kimmich_850_0717.jpg/960px-20180602_FIFA_Friendly_Match_Austria_vs._Germany_Joshua_Kimmich_850_0717.jpg" },
    { id: 643, name: "N. Barella", pos: "MED", pac: 81, sho: 78, pas: 84, def: 83, phy: 80, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://sempreinter.com/wp-content/uploads/2021/10/Nicolo-Barella-3-1-scaled-e1633615982244.jpg" },
    { id: 644, name: "Marquinhos", pos: "DEF", pac: 79, sho: 56, pas: 74, def: 88, phy: 82, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCshNm3OJ3zVFJV6peJeERZjQAH2h_tfJa-Q&s" },
    { id: 645, name: "P. Foden", pos: "MED", pac: 86, sho: 86, pas: 85, def: 57, phy: 63, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/originals/30/8b/84/308b846c2e56ef02f9b18696256cc99e.jpg" },
    { id: 646, name: "C. Palmer", pos: "MED", pac: 79, sho: 84, pas: 85, def: 55, phy: 65, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://i.kym-cdn.com/photos/images/newsfeed/002/838/629/39b.jpg" },
    { id: 647, name: "G. Rodrygo", pos: "DEL", pac: 91, sho: 83, pas: 81, def: 40, phy: 68, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://images.meme-arsenal.com/d907b94d69c2ab52af28b044525c2111.jpg" },
    { id: 648, name: "N. Williams", pos: "DEL", pac: 94, sho: 79, pas: 77, def: 40, phy: 65, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5YAsrMJ6pG4jOObFRxvCkqMXDKVpNmH5hSA&s" },
    { id: 649, name: "I. Williams", pos: "DEL", pac: 93, sho: 82, pas: 72, def: 45, phy: 80, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://pbs.twimg.com/media/FFjNDgrXwAUaFsi.jpg" },
    { id: 650, name: "R. Leão", pos: "DEL", pac: 94, sho: 85, pas: 78, def: 35, phy: 78, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://pbs.twimg.com/media/F3LB8dmXIAAfxwg.jpg" },
    { id: 651, name: "Mamardashvili", pos: "POR", sal: 83, par: 90, saq: 78, ref: 91, vel: 84, posi: 90, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzZ_d0xvOOYRimgMMepoOivPoYEmSCQ7dFDg&s" },
    { id: 652, name: "F. de Jong", pos: "MED", pac: 82, sho: 72, pas: 88, def: 80, phy: 78, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://e00-marca.uecdn.es/assets/multimedia/imagenes/2022/09/23/16639478284639.jpg" },
    { id: 653, name: "Sergio Ramos", pos: "DEF", pac: 78, sho: 70, pas: 75, def: 90, phy: 88, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2n297NFs8qOJeCSars9pa81ZkOrHc-pniKg&s" },
    { id: 654, name: "Varane", pos: "DEF", pac: 84, sho: 49, pas: 68, def: 89, phy: 84, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://pbs.twimg.com/profile_images/1426617019928129537/Hq5_AcCB_400x400.jpg" },
    { id: 655, name: "Puyol", pos: "DEF", pac: 72, sho: 50, pas: 65, def: 92, phy: 88, rep: 5000, priceBasic: 2000000, pricePrem: 150, img: "https://www.rodneypikeart.com/wp-content/uploads/2017/06/Carles-Puyol-1024x768.jpg" },
    { id: 656, name: "Marcelo", pos: "DEF", pac: 83, sho: 75, pas: 84, def: 82, phy: 78, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://static.wikia.nocookie.net/memes-pedia/images/6/6a/Marselo.png/revision/latest?cb=20200108165346&path-prefix=es" },
    { id: 657, name: "Xavi Alonso", pos: "MED", pac: 65, sho: 78, pas: 92, def: 86, phy: 82, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://estaticos-cdn.prensaiberica.es/clip/bc2feed5-654c-41c7-b3fe-c272f4b34e89_alta-libre-aspect-ratio_default_0.jpg" },
    { id: 658, name: "Xavi Hernandez", pos: "MED", pac: 70, sho: 75, pas: 96, def: 83, phy: 73, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://phantom-marca.unidadeditorial.es/2bdef96b9027219076a397ae474ba34b/resize/640/assets/multimedia/imagenes/2023/04/27/16825702042066.jpg" },
    { id: 659, name: "Iniesta", pos: "MED", pac: 82, sho: 81, pas: 94, def: 72, phy: 68, rep: 5000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI9TnfBVTllJGY4zv9P6sezGHd0PHv2HQSsg&s" },
    { id: 660, name: "Ronaldo", pos: "DEL", pac: 96, sho: 96, pas: 90, def: 45, phy: 85, rep: 6000, priceBasic: 2000000, pricePrem: 150, img: "https://images.meme-arsenal.com/a4ef20509403920815bbf03d9eb0aa37.jpg" },
    { id: 661, name: "R. Carlos", pos: "DEF", pac: 92, sho: 82, pas: 86, def: 85, phy: 83, rep: 5000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0Ne75q2lCt7jwRD5qduInCr1-y7as-9LllA&s" },
    { id: 662, name: "Casemiro", pos: "MED", pac: 60, sho: 75, pas: 80, def: 91, phy: 90, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG-RxJKaO-o1-0QYIshQ_6eHZC8j7oK-l90w&s" },
    { id: 663, name: "L. Modric", pos: "MED", pac: 76, sho: 80, pas: 92, def: 82, phy: 70, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://i.redd.it/tiny-lukita-modric-10-v0-1pmpht7peql81.jpg?width=1080&format=pjpg&auto=webp&s=d066323331a19f7c6d45835386f58fc6c576ce52" },
    { id: 664, name: "T. Kroos", pos: "MED", pac: 65, sho: 86, pas: 94, def: 78, phy: 74, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRGgkk2_6qgedwmN_EBqV9qI3MyfPf5PiJ_Q&s" },
    { id: 665, name: "S. Busquets", pos: "MED", pac: 58, sho: 70, pas: 88, def: 90, phy: 82, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe8BkkQGlAtcr2FFmWrFZYdsdksAFbAunnVA&s" },
    { id: 666, name: "Pique", pos: "DEF", pac: 67, sho: 61, pas: 74, def: 90, phy: 84, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4GCkYabKHAotXda3YmdbNY_rtkBQvcnWKfQ&s" },
    { id: 667, name: "Mascherano", pos: "DEF", pac: 72, sho: 64, pas: 78, def: 89, phy: 86, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Javier_Mascherano_NE_Revolution_Inter_Miami_7.9.25-040_%28cropped%29.jpg/330px-Javier_Mascherano_NE_Revolution_Inter_Miami_7.9.25-040_%28cropped%29.jpg" },
    { id: 668, name: "Dybala", pos: "DEL", pac: 82, sho: 84, pas: 85, def: 45, phy: 65, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn0mgIG9lOBdjb2v_MNS3Wsl1HtUI_YXZrYQ&s" },
    { id: 669, name: "Jordi Alba", pos: "DEF", pac: 90, sho: 69, pas: 82, def: 84, phy: 75, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUzYS01Drh0XErHlv_yaYphbhO22aW2th2nw&s-" },
    { id: 670, name: "Kun Agüero", pos: "DEL", pac: 88, sho: 92, pas: 85, def: 40, phy: 78, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb9WAhXRvqZsH3Z9OXXS4kZxu5Jg09MB13qw&s" },
    { id: 671, name: "Ter Stegen", pos: "POR", sal: 91, par: 88, saq: 94, ref: 87, vel: 84, posi: 90, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://barcauniversal.com/wp-content/uploads/2025/08/fc-barcelona-v-ssc-napoli-round-of-16-second-leg-uefa-champions-league-2023-24-scaled.jpg" },
    { id: 672, name: "Joan Garcia", pos: "POR", sal: 79, par: 81, saq: 77, ref: 80, vel: 80, posi: 83, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfzQMiGiz4Wo3cnv-1PB4oIHgSOg_GNwDIzw&s" },
    { id: 673, name: "Godin", pos: "DEF", pac: 64, sho: 52, pas: 65, def: 90, phy: 87, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://media.themoviedb.org/t/p/w235_and_h235_face/gE5FVq48t1SIwOIwPtXwPWBCbBU.jpg" },
    { id: 674, name: "Filipe Luis", pos: "DEF", pac: 78, sho: 65, pas: 76, def: 84, phy: 79, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://img.a.transfermarkt.technology/portrait/big/21725-1447152742.jpg?lm=1" },
    { id: 675, name: "Koke", pos: "MED", pac: 70, sho: 75, pas: 85, def: 75, phy: 75, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://album.mediaset.es/eimg/2025/11/11/koke-okkkkjpg-jpg-16-9-aspect-ratio-default-0_da39.jpg" },
    { id: 676, name: "A. Correa", pos: "DEL", pac: 86, sho: 82, pas: 78, def: 45, phy: 70, rep: 1500, priceBasic: 2000000, pricePrem: 150, img: "https://media.tenor.com/N__bujihGRsAAAAe/angel-correa.png" },
    { id: 677, name: "Joao Felix", pos: "DEL", pac: 83, sho: 82, pas: 82, def: 40, phy: 68, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://phantom.estaticos-marca.com/dc91d80f711c73e0b796c35691b638b2/resize/828/f/jpg/assets/multimedia/imagenes/2023/09/19/16951604567922.jpg" },
    { id: 678, name: "De Paul", pos: "MED", pac: 75, sho: 78, pas: 84, def: 70, phy: 80, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://www.rosario3.com/__export/1684933220601/sites/rosario3/img/2023/05/24/rodrigo_de_paul_crop1684933129163.jpg_682626441.jpg" },
    { id: 679, name: "Carrasco", pos: "MED", pac: 88, sho: 80, pas: 78, def: 50, phy: 72, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://e00-marca.uecdn.es/assets/multimedia/imagenes/2023/08/04/16911571971081.jpg" },
    { id: 680, name: "Llorente", pos: "MED", pac: 88, sho: 82, pas: 80, def: 78, phy: 84, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://img.asmedia.epimg.net/resizer/v2/SOB3XOY3WRAERMRK3MJH7U7YFU.jpg?auth=ef732fc6e1d37995e68a1a1befdcdccd698270be953d1df424d96604f800e362&width=1200&height=1200&smart=true" },
    { id: 681, name: "Oblak", pos: "POR", sal: 84, par: 93, saq: 80, ref: 90, vel: 83, posi: 98, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://ctxt.es/images/cache/800x540/nocrop/images%7Ccms-image-000023026.jpg" },
    { id: 682, name: "Savic", pos: "DEF", pac: 62, sho: 40, pas: 60, def: 85, phy: 84, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://www.sportyou.es/blog/wp-content/uploads/2018/05/savic.jpg" },
    { id: 683, name: "P. Maldini", pos: "DEF", pac: 84, sho: 66, pas: 77, def: 95, phy: 88, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/474x/0a/3b/f5/0a3bf59885969a05c60c999faddd67d0.jpg" },
    { id: 684, name: "Yashin", pos: "POR", sal: 93, par: 95, saq: 86, ref: 96, vel: 90, posi: 98, rep: 4500, priceBasic: 2000000, pricePrem: 150, img: "https://www.panenka.org/wp-content/uploads/2021/08/Captura-de-pantalla-2021-08-30-a-las-10.31.42-768x432.png" },
    { id: 685, name: "Cafu", pos: "DEF", pac: 91, sho: 67, pas: 82, def: 90, phy: 86, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://objetos-xlk.estaticos-marca.com/uploads/2025/04/20/680536007f5c8.jpeg" },
    { id: 686, name: "J. Cruyff", pos: "DEL", pac: 91, sho: 92, pas: 94, def: 50, phy: 75, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/736x/a3/d1/39/a3d1398a01087c93146fd4676c0ef5fe.jpg" },
    { id: 687, name: "Victor Valdes", pos: "POR", sal: 90, par: 90, saq: 88, ref: 91, vel: 86, posi: 89, rep: 4500, priceBasic: 2000000, pricePrem: 150, img: "https://www.aupaathletic.com/comun/jugadores_fotos/foto_jugador-111.jpg" },
    { id: 688, name: "Di Stefano", pos: "DEL", pac: 90, sho: 93, pas: 90, def: 65, phy: 82, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://www.tiempoar.com.ar/wp-content/uploads/2024/07/Di-Stefano-como-jugador-en-el-Madrid-500x333.jpg" },
    { id: 689, name: "F. Hierro", pos: "DEF", pac: 70, sho: 76, pas: 78, def: 91, phy: 86, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://www.footballdatabase.eu/images/photos/players/1998-1999/a_0/380.jpg" },
    { id: 690, name: "Eusebio", pos: "DEL", pac: 94, sho: 96, pas: 90, def: 42, phy: 80, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://revistalibero.com/cdn/shop/articles/Eusebio.jpg?v=1638445765" },
    { id: 691, name: "Rooney", pos: "DEL", pac: 82, sho: 91, pas: 88, def: 55, phy: 88, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://pbs.twimg.com/media/CwC0-8cWAAYL-vH.jpg" },
    { id: 692, name: "A. di Maria", pos: "MED", pac: 91, sho: 86, pas: 89, def: 48, phy: 70, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNvI-TU1G0ikjlwyECWPURX8tdhE35JRp6Rg&s" },
    { id: 693, name: "Robben", pos: "DEL", pac: 93, sho: 92, pas: 88, def: 40, phy: 75, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://img.a.transfermarkt.technology/portrait/big/4360-1719545379.jpg?lm=1" },
    { id: 694, name: "Neuer", pos: "POR", sal: 96, par: 90, saq: 94, ref: 89, vel: 87, posi: 90, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://pbs.twimg.com/media/Gt7lBlbWYAAtHkU.jpg" },
    { id: 695, name: "R. Gonzalez", pos: "DEL", pac: 85, sho: 92, pas: 84, def: 45, phy: 78, rep: 4500, priceBasic: 2000000, pricePrem: 150, img: "https://fotografias.lasexta.com/clipping/cmsimages01/2020/08/11/6F67F8B9-58F1-469A-9D5B-ACC709494524/104.jpg?crop=500,500,x85,y0&width=1200&height=1200&optimize=low&format=webply" },
    { id: 696, name: "Roberto Baggio", pos: "DEL", pac: 88, sho: 92, pas: 94, def: 45, phy: 70, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfeFsDWdblOqe9jFlohT500ciFlAmwACd6oA&s" },
    { id: 697, name: "Thierry Henry", pos: "DEL", pac: 94, sho: 93, pas: 86, def: 50, phy: 82, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/736x/44/a9/e8/44a9e8e9984c0938dc703c9aa06b8967.jpg" },
    { id: 698, name: "Ronaldinho", pos: "MED", pac: 91, sho: 93, pas: 95, def: 50, phy: 80, rep: 6000, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCWZ8pH70yhFCCrH20IQhdx-522HpgLVxW5w&s" },
    { id: 699, name: "F. Puskas", pos: "DEL", pac: 90, sho: 96, pas: 88, def: 40, phy: 78, rep: 4500, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/736x/44/ad/48/44ad4874969ef11e7ecd1024f30a7699.jpg" },
    { id: 700, name: "Kaká", pos: "MED", pac: 89, sho: 90, pas: 91, def: 60, phy: 75, rep: 3000, priceBasic: 2000000, pricePrem: 150, img: "https://media.printler.com/media/photo/145625-1.jpg?rmode=crop&width=638&height=900" },
    { id: 701, name: "Ibrahimovic", pos: "DEL", pac: 78, sho: 94, pas: 86, def: 40, phy: 90, rep: 4000, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/236x/d1/84/83/d18483dbf5325f469aa715d7d5242afb.jpg" },
    { id: 702, name: "F. Totti", pos: "DEL", pac: 75, sho: 91, pas: 92, def: 45, phy: 78, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://img.asmedia.epimg.net/resizer/v2/YXZXGY25YFLJXGLIPSQZMJYZAI.jpg?auth=b6a1ee2164a31bbaf7a7f31029bee76a62f93d1b735978cac1f0c657f9e947f9&width=1472&height=1104&smart=true" },
    { id: 703, name: "Gundogan", pos: "MED", pac: 69, sho: 80, pas: 88, def: 73, phy: 71, rep: 3500, priceBasic: 2000000, pricePrem: 150, img: "https://i.redd.it/i2ury833z4me1.jpeg" },
    { id: 704, name: "Camavinga", pos: "MED", pac: 78, sho: 70, pas: 80, def: 82, phy: 82, rep: 2000, priceBasic: 2000000, pricePrem: 150, img: "https://i.pinimg.com/474x/79/7f/60/797f60c83743e3fa97e68665309eb540.jpg" },
    { id: 705, name: "Grealish", pos: "MED", pac: 76, sho: 78, pas: 85, def: 50, phy: 70, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://media.bolavip.com/wp-content/uploads/sites/18/2024/06/07085826/GettyImages-2155984484-scaled-e1719767995850-714x535.webp" },
    { id: 706, name: "Endrick", pos: "DEL", pac: 88, sho: 83, pas: 70, def: 30, phy: 72, rep: 2500, priceBasic: 2000000, pricePrem: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB9gFTaAXauJ8L4rpJtwbpSg5UC4y4-8S-Nw&s" },
    { id: 707, name: "Guti", pos: "MED", pac: 70, sho: 84, pas: 91, def: 60, phy: 69, rep: 5000, priceBasic: 2000000, pricePrem: 150, img: "https://www.shutterstock.com/editorial/image-editorial/N1zeQe41NaTfgez9NzI3MA==/jose-maria-guti--real-madrid-captain-440nw-7436431bh.jpg" },
    { id: 708, name: "M. Soriano", pos: "MED", pac: 75, sho: 70, pas: 76, def: 55, phy: 60, rep: 500, priceBasic: 2000000, pricePrem: 150, img: "https://img.asmedia.epimg.net/resizer/v2/NZW5M7PSTNGHFDX3XVAOJ3VJZM.jpg?auth=46b53182d8d8c4f71e873ec2e7514488c43b1fc4072f0b11eaea7d705885fbd5&width=1200&height=1200&smart=true" },
    { id: 709, name: "José Ángel", pos: "MED", pac: 72, sho: 60, pas: 68, def: 74, phy: 72, rep: 500, priceBasic: 2000000, pricePrem: 150, img: "https://www.bdfutbol.com/i/j/401089h.jpg?v=1717578381" },
    { id: 710, name: "Mella", pos: "DEL", pac: 85, sho: 65, pas: 65, def: 40, phy: 60, rep: 500, priceBasic: 2000000, pricePrem: 150, img: "https://assets.laliga.com/squad/2025/t180/p554651/2048x2225/p554651_t180_2025_1_001_000.png" },
    { id: 711, name: "Luismi Cruz", pos: "DEL", pac: 82, sho: 68, pas: 66, def: 38, phy: 62, rep: 500, priceBasic: 2000000, pricePrem: 150, img: "https://img.a.transfermarkt.technology/portrait/big/610461-1647594517.jpg?lm=1" },
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PLAYERS_DB };
}
/* SOURCE ORIGIN: app.js (original app source begins here). */
const firebaseConfig = {
    apiKey: "AIzaSyBvlnwg6VwX-U5yqjiG350ERFtc6cGrNlA",
    authDomain: "inafuma-y-beben-10cfc.firebaseapp.com",
    projectId: "inafuma-y-beben-10cfc",
    storageBucket: "inafuma-y-beben-10cfc.firebasestorage.app",
    messagingSenderId: "745321582772",
    appId: "1:745321582772:web:eb3f39dcb80df0d6eec7e1",
    measurementId: "G-JZGK0D0JMS"
};

// Arrancamos los motores de la nube
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
window.onerror = function(msg, url, lineNo, columnNo, error) {
    console.error('Global Error:', msg, 'at', lineNo, ':', columnNo);
    return false;
};


function getAvatar(name) { return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&bold=true`; }
function escapeHTML(str) {
    if (!str || typeof str !== 'string') return str;
    // Las comillas también: así el texto es seguro dentro de atributos HTML
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return str.replace(/[&<>"']/g, c => entities[c]);
}

function formatM(num) {
    return num >= 1000000 ? (num / 1000000).toFixed(1) + 'M' : num.toLocaleString();
}

// Para buscar sin tener en cuenta mayúsculas ni acentos
function normalizeSearch(text) {
    return text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const MAX_ATTRIBUTE = 99;
const TRAINABLE_ATTRIBUTES = ['pac', 'sho', 'pas', 'def', 'phy', 'sal', 'par', 'saq', 'ref', 'vel', 'posi'];
const clampAttributes = p => TRAINABLE_ATTRIBUTES.forEach(key => { if (p[key] > MAX_ATTRIBUTE) p[key] = MAX_ATTRIBUTE; });

// Media (OVR) de un jugador: la misma en plantilla, sobres y partidos
const getPlayerOVR = p => Number.isFinite(p.ovr) ? p.ovr : calcPlayerOVR(p);

function getAuthUsername(rawName) {
    if (!rawName || typeof rawName !== 'string') return '';
    return rawName.trim();
}

function getAuthEmail(rawName) {
    if (!rawName || typeof rawName !== 'string') return '';
    const normalized = rawName
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, '')
        .replace(/[^a-z0-9._-]/g, '');
    return normalized ? `${normalized}@inafuma.com` : '';
}

// PLAYERS_DB source is merged above from players_db.js.

// === COMPETITIVE RANK CONSTANTS & LOGIC ===
const RANK_NAMES = [
    'Novato', 'Principiante', 'Amateur', 'Intermedio',
    'Avanzado', 'Pro', 'Maestro', 'Leyenda', 'Top Global'
];

function getRankIndex(rankName) {
    return RANK_NAMES.indexOf(rankName);
}

function calculateRankPoints(currentRank, currentSubrank, matchResult) {
    const rankIdx = getRankIndex(currentRank);
    let ptsChange = 0;

    if (matchResult === 'win') {
        // Asymmetric logic: lower ranks gain more points, higher ranks gain fewer
        if (rankIdx <= 1) ptsChange = 30; // Novato, Principiante
        else if (rankIdx <= 3) ptsChange = 25; // Amateur, Intermedio
        else if (rankIdx <= 5) ptsChange = 20; // Avanzado, Pro
        else if (rankIdx <= 7) ptsChange = 15; // Maestro, Leyenda
        else ptsChange = 10; // Top Global
    }
    else if (matchResult === 'draw') {
        if (rankIdx <= 2) ptsChange = 10;
        else if (rankIdx <= 5) ptsChange = 5;
        else if (rankIdx <= 7) ptsChange = 0;
        else ptsChange = -5; // Top Global gets penalized slightly for draws
    }
    else { // loss
        // Asymmetric logic: lower ranks lose fewer points, higher ranks lose more
        if (rankIdx === 0) ptsChange = -5; // Novato
        else if (rankIdx <= 2) ptsChange = -10; // Principiante, Amateur
        else if (rankIdx <= 4) ptsChange = -15; // Intermedio, Avanzado
        else if (rankIdx <= 6) ptsChange = -20; // Pro, Maestro
        else ptsChange = -25; // Leyenda, Top Global
    }

    return ptsChange;
}

function processRankUpdate(state, ptsChange) {
    let comp = state.competitive;
    if (!comp) return;

    comp.points += ptsChange;

    // Promotion logic (100 pts to next subrank)
    if (comp.points >= 100) {
        if (comp.subrank < 3) {
            comp.subrank++;
            comp.points -= 100;
        } else {
            // Next Rank!
            const nextRankIdx = getRankIndex(comp.rank) + 1;
            if (nextRankIdx < RANK_NAMES.length) {
                comp.rank = RANK_NAMES[nextRankIdx];
                comp.subrank = 1;
                comp.points -= 100;
            } else {
                // Max rank reached, cap points
                comp.points = 100;
            }
        }
    }
    // Demotion logic
    else if (comp.points < 0) {
        if (comp.subrank > 1) {
            comp.subrank--;
            comp.points += 100;
        } else {
            const prevRankIdx = getRankIndex(comp.rank) - 1;
            // Never drop below Novato I
            if (prevRankIdx >= 0) {
                comp.rank = RANK_NAMES[prevRankIdx];
                comp.subrank = 3;
                comp.points += 100;
            } else {
                comp.points = 0; // Hard cap at Novato I (0 points)
            }
        }
    }
}

/* FC 26 ratings: https://raw.githubusercontent.com/T-Bone47/EA_FC_INTELLIGENCE/main/data/fc26_real_foundation/players.csv
   Rows marked EST use estimates for clubs absent from that dataset. Goalkeeper
   VEL is a compatibility proxy (mean diving/reflexes); the other five GK stats
   map to the dataset's goalkeeper attributes. Row: club|name|position|OVR|six stats|source. */
const FC26_PLAYER_ROWS = [
    "LIV|Mohamed Salah|MD|91|89|88|86|90|45|76|EA",
    "LIV|Virgil van Dijk|DFC|90|73|60|72|72|90|87|EA",
    "LIV|Florian Wirtz|MCO|89|80|82|88|90|54|67|EA",
    "LIV|Alisson|POR|89|86|85|86|89|88|90|EA",
    "LIV|Alexander Isak|DC|88|83|89|73|85|39|76|EA",
    "LIV|Alexis Mac Allister|MC|87|66|82|85|85|78|76|EA",
    "LIV|Ibrahima Konaté|DFC|86|77|34|63|69|86|85|EA",
    "LIV|Ryan Gravenberch|MCD|85|76|76|81|85|81|81|EA",
    "LIV|Cody Gakpo|MI|84|83|82|80|83|47|74|EA",
    "LIV|Giorgi Mamardashvili|POR|84|84|81|72|84|84|84|EA",
    "LIV|Dominik Szoboszlai|MCO|83|79|82|84|82|67|76|EA",
    "LIV|Jeremie Frimpong|LD|83|94|62|74|84|72|63|EA",
    "LIV|Hugo Ekitiké|DC|83|86|78|69|85|33|73|EA",
    "LIV|Milos Kerkez|LI|82|87|59|75|78|77|80|EA",
    "LIV|Andrew Robertson|LI|82|74|61|80|77|79|75|EA",
    "LIV|Federico Chiesa|MD|81|87|80|75|83|44|68|EA",
    "LIV|Curtis Jones|MCO|80|74|74|76|82|72|76|EA",
    "LIV|Wataru Endo|MCD|79|58|68|71|77|79|73|EA",
    "RMA|Kylian Mbappé|DC|91|97|90|81|92|37|76|EA",
    "RMA|Jude Bellingham|MCO|90|80|86|83|90|78|85|EA",
    "RMA|Federico Valverde|MC|89|88|84|84|84|83|85|EA",
    "RMA|Vini Jr.|EI|89|95|84|81|91|29|69|EA",
    "RMA|Thibaut Courtois|POR|89|85|89|76|90|88|88|EA",
    "RMA|Antonio Rüdiger|DFC|86|79|55|72|70|84|86|EA",
    "RMA|Trent Alexander-Arnold|LD|86|76|72|89|80|80|74|EA",
    "RMA|Carvajal|LD|85|80|58|79|81|81|79|EA",
    "RMA|Rodrygo|ED|85|88|80|79|87|31|64|EA",
    "RMA|Aurélien Tchouaméni|MCD|84|71|69|79|78|81|82|EA",
    "RMA|Éder Militão|DFC|84|82|50|69|71|85|82|EA",
    "RMA|Eduardo Camavinga|MC|83|80|68|81|84|78|80|EA",
    "RMA|David Alaba|DFC|82|68|71|82|79|82|75|EA",
    "RMA|Dean Huijsen|DFC|82|71|55|73|74|82|76|EA",
    "RMA|Brahim|MD|82|82|74|79|85|31|58|EA",
    "RMA|Ferland Mendy|LI|81|85|64|74|75|78|84|EA",
    "RMA|Dani Ceballos|MC|81|61|71|80|82|72|67|EA",
    "RMA|Arda Güler|MD|81|70|77|83|83|52|50|EA",
    "MCI|Rodri|MCD|90|65|80|86|84|86|85|EA",
    "MCI|Erling Haaland|DC|90|86|91|70|80|45|88|EA",
    "MCI|Gianluigi Donnarumma|POR|89|90|83|70|90|90|87|EA",
    "MCI|Rúben Dias|DFC|86|59|39|69|69|86|84|EA",
    "MCI|Tijjani Reijnders|MC|86|79|79|82|85|77|77|EA",
    "MCI|Phil Foden|ED|85|81|81|82|89|57|57|EA",
    "MCI|Joško Gvardiol|LI|84|78|71|75|78|84|82|EA",
    "MCI|Bernardo Silva|MC|84|61|78|83|89|71|65|EA",
    "MCI|Omar Marmoush|DC|84|89|85|76|86|34|71|EA",
    "MCI|Mateo Kovačić|MC|83|67|74|81|83|73|72|EA",
    "MCI|Nathan Aké|DFC|83|72|53|72|75|84|74|EA",
    "MCI|John Stones|DFC|82|64|58|74|75|84|72|EA",
    "MCI|Savinho|ED|82|87|71|78|86|30|53|EA",
    "MCI|Rayan Aït-Nouri|LI|81|84|53|76|84|77|70|EA",
    "MCI|Rayan Cherki|ED|81|75|75|80|88|21|65|EA",
    "MCI|Jérémy Doku|EI|80|91|71|72|87|32|68|EA",
    "MCI|Matheus Nunes|LD|79|85|70|76|79|73|76|EA",
    "MCI|Nico González|MCD|79|67|70|77|77|74|80|EA",
    "FCB|Raphinha|MI|89|91|84|85|87|53|75|EA",
    "FCB|Lamine Yamal|MD|89|85|81|86|90|23|53|EA",
    "FCB|Pedri|MC|89|77|73|85|91|78|77|EA",
    "FCB|Robert Lewandowski|DC|88|74|89|79|85|44|84|EA",
    "FCB|Frenkie de Jong|MC|87|82|71|85|87|78|77|EA",
    "FCB|Jules Koundé|LD|87|84|47|74|79|86|84|EA",
    "FCB|Marc-André ter Stegen|POR|86|84|84|89|85|85|84|EA",
    "FCB|Dani Olmo|MCO|85|73|79|83|87|50|56|EA",
    "FCB|Wojciech Szczęsny|POR|84|82|83|75|84|83|84|EA",
    "FCB|Gavi|MC|83|76|66|78|85|68|70|EA",
    "FCB|Balde|LI|83|91|50|75|79|78|67|EA",
    "FCB|Ferran Torres|EI|83|83|81|79|83|35|68|EA",
    "FCB|Ronald Araujo|DFC|83|80|53|63|61|81|83|EA",
    "FCB|Joan García|POR|83|81|82|77|86|84|83|EA",
    "FCB|Pau Cubarsí|DFC|82|70|42|66|77|84|76|EA",
    "FCB|Fermín|MCO|80|74|75|75|82|62|55|EA",
    "FCB|Marcus Rashford|MI|80|87|82|77|80|33|63|EA",
    "FCB|Andreas Christensen|DFC|80|64|32|67|70|81|74|EA",
    "ARS|Gabriel|DFC|88|64|44|64|65|88|84|EA",
    "ARS|Bukayo Saka|ED|88|84|82|85|88|60|73|EA",
    "ARS|Declan Rice|MCD|87|72|73|84|80|83|83|EA",
    "ARS|William Saliba|DFC|87|77|39|68|72|87|83|EA",
    "ARS|Martin Ødegaard|MC|87|68|79|88|87|67|65|EA",
    "ARS|Viktor Gyökeres|DC|87|90|86|73|81|36|91|EA",
    "ARS|David Raya|POR|87|86|84|87|87|87|85|EA",
    "ARS|Mikel Merino|MC|83|63|79|80|80|81|80|EA",
    "ARS|Zubimendi|MCD|83|66|67|79|79|80|73|EA",
    "ARS|Eberechi Eze|MCO|83|74|80|81|87|50|68|EA",
    "ARS|Piero Hincapié|DFC|83|84|41|65|72|84|82|EA",
    "ARS|Leandro Trossard|EI|83|80|81|80|85|30|60|EA",
    "ARS|Benjamin White|LD|83|70|35|75|75|83|78|EA",
    "ARS|Jurriën Timber|LD|82|76|48|72|77|82|80|EA",
    "ARS|Kai Havertz|DC|82|72|79|78|81|48|74|EA",
    "ARS|Gabriel Martinelli|EI|81|90|77|75|83|46|72|EA",
    "ARS|Noni Madueke|ED|80|88|75|74|83|45|69|EA",
    "ARS|Gabriel Jesus|DC|80|81|79|74|86|39|71|EA",
    "CHE|Cole Palmer|MCO|87|75|83|87|87|50|65|EA",
    "CHE|Moisés Caicedo|MCD|87|71|64|78|81|84|82|EA",
    "CHE|Marc Cucurella|LI|84|75|64|79|80|82|79|EA",
    "CHE|Enzo Fernández|MC|84|68|75|85|81|73|75|EA",
    "CHE|Reece James|LD|81|76|71|82|77|81|81|EA",
    "CHE|Andrey Santos|MC|80|74|69|74|78|77|80|EA",
    "CHE|Pedro Neto|ED|80|91|76|74|82|40|68|EA",
    "CHE|Levi Colwill|DFC|80|70|43|71|72|81|80|EA",
    "CHE|Malo Gusto|LD|79|84|45|75|78|73|74|EA",
    "CHE|Trevoh Chalobah|DFC|79|66|53|69|70|80|78|EA",
    "CHE|João Pedro|DC|79|78|78|72|81|37|70|EA",
    "CHE|Wesley Fofana|DFC|79|74|41|62|71|80|78|EA",
    "CHE|Romeo Lavia|MCD|78|69|52|72|77|77|75|EA",
    "CHE|Jorrel Hato|LI|78|85|41|70|74|75|73|EA",
    "CHE|Estêvão|MD|78|90|74|73|82|33|57|EA",
    "CHE|Liam Delap|DC|78|79|80|60|76|30|81|EA",
    "CHE|Raheem Sterling|EI|78|82|74|74|82|42|48|EA",
    "CHE|Jamie Gittens|MI|78|92|73|66|84|27|59|EA",
    "ATM|Jan Oblak|POR|88|85|90|78|87|86|86|EA",
    "ATM|Julián Alvarez|DC|87|85|87|81|87|57|79|EA",
    "ATM|Antoine Griezmann|DC|85|77|86|85|88|59|73|EA",
    "ATM|Marcos Llorente|LD|84|89|79|78|81|78|82|EA",
    "ATM|Álex Baena|MI|84|79|76|84|82|65|68|EA",
    "ATM|Alexander Sørloth|DC|84|77|82|71|76|36|85|EA",
    "ATM|Dávid Hancko|DFC|83|77|66|73|74|82|82|EA",
    "ATM|José María Giménez|DFC|83|73|46|60|62|85|82|EA",
    "ATM|Robin Le Normand|DFC|83|65|28|59|63|84|80|EA",
    "ATM|Pablo Barrios|MC|82|80|70|74|80|74|71|EA",
    "ATM|Conor Gallagher|MC|81|75|76|80|78|79|84|EA",
    "ATM|Johnny Cardoso|MCD|81|72|67|76|78|80|77|EA",
    "ATM|Koke|MC|81|61|72|83|78|76|77|EA",
    "ATM|Giuliano Simeone|MD|81|91|73|72|81|45|81|EA",
    "ATM|Javi Galán|LI|80|78|56|75|79|77|73|EA",
    "ATM|Clément Lenglet|DFC|80|54|45|69|64|82|76|EA",
    "ATM|Nahuel Molina|LD|79|82|67|73|76|75|71|EA",
    "ATM|Thiago Almada|MCO|79|79|74|79|83|51|58|EA",
    "BAY|Joshua Kimmich|MCD|89|72|74|89|84|83|79|EA",
    "BAY|Harry Kane|DC|89|64|92|83|82|48|82|EA",
    "BAY|Jamal Musiala|MCO|88|80|82|80|90|66|65|EA",
    "BAY|Jonathan Tah|DFC|87|63|38|60|63|87|86|EA",
    "BAY|Michael Olise|MD|86|78|80|84|87|50|66|EA",
    "BAY|Luis Díaz|MI|85|88|81|76|87|45|75|EA",
    "BAY|Dayot Upamecano|DFC|85|77|45|64|73|84|84|EA",
    "BAY|Alphonso Davies|LI|84|94|66|78|85|74|76|EA",
    "BAY|Manuel Neuer|POR|84|81|81|90|81|81|86|EA",
    "BAY|Leon Goretzka|MC|82|77|78|80|80|80|82|EA",
    "BAY|Konrad Laimer|LD|82|82|69|76|75|81|76|EA",
    "BAY|Serge Gnabry|MI|82|79|83|78|84|43|66|EA",
    "BAY|Kim Min Jae|DFC|82|73|33|58|63|83|84|EA",
    "BAY|Raphaël Guerreiro|LI|80|69|78|85|88|74|54|EA",
    "BAY|Nicolas Jackson|DC|80|82|77|69|79|40|77|EA",
    "BAY|Aleksandar Pavlović|MCD|79|62|64|79|78|76|71|EA",
    "BAY|Hiroki Ito|DFC|78|74|57|71|72|80|72|EA",
    "BAY|Josip Stanišić|DFC|78|73|44|65|69|79|74|EA",
    "BVB|Serhou Guirassy|DC|87|72|88|76|83|45|83|EA",
    "BVB|Gregor Kobel|POR|86|87|83|64|87|87|86|EA",
    "BVB|Nico Schlotterbeck|DFC|85|74|60|75|73|85|82|EA",
    "BVB|Julian Brandt|MCO|83|74|78|83|84|44|70|EA",
    "BVB|Felix Nmecha|MCD|82|82|74|73|81|80|86|EA",
    "BVB|Emre Can|DFC|82|77|76|72|74|82|84|EA",
    "BVB|Waldemar Anton|DFC|82|69|47|67|66|84|84|EA",
    "BVB|Karim Adeyemi|MD|81|96|76|72|82|36|69|EA",
    "BVB|Niklas Süle|DFC|81|61|51|68|67|81|79|EA",
    "BVB|Marcel Sabitzer|MCD|80|74|80|80|80|76|76|EA",
    "BVB|Pascal Groß|MCD|80|48|75|84|79|72|76|EA",
    "BVB|Ramy Bensebaini|LI|79|73|70|70|77|78|79|EA",
    "BVB|Julian Ryerson|LD|79|74|63|71|76|77|82|EA",
    "BVB|Maximilian Beier|DC|79|86|79|68|80|43|62|EA",
    "BVB|Fábio Silva|DC|79|81|77|64|79|32|79|EA",
    "BVB|Daniel Svensson|LI|77|77|56|75|76|73|74|EA",
    "BVB|Yan Couto|LD|77|78|61|77|83|69|61|EA",
    "BVB|Carney Chukwuemeka|MCO|76|74|66|74|79|57|66|EA",
    "JUV|Bremer|DFC|85|82|50|58|66|86|80|EA",
    "JUV|Manuel Locatelli|MCD|84|63|69|80|76|81|78|EA",
    "JUV|Loïs Openda|DC|83|95|81|69|81|31|80|EA",
    "JUV|Jonathan David|DC|82|81|82|71|80|34|78|EA",
    "JUV|Dušan Vlahović|DC|82|78|84|69|77|29|82|EA",
    "JUV|Khéphren Thuram|MC|81|78|76|77|80|81|81|EA",
    "JUV|Filip Kostić|MI|81|82|76|81|80|70|77|EA",
    "JUV|Teun Koopmeiners|MCO|81|70|79|83|78|75|75|EA",
    "JUV|Michele Di Gregorio|POR|81|82|78|79|85|84|83|EA",
    "JUV|Pierre Kalulu|DFC|80|80|53|68|70|81|76|EA",
    "JUV|Federico Gatti|DFC|80|76|42|53|65|81|80|EA",
    "JUV|Andrea Cambiaso|LI|79|78|70|77|79|75|70|EA",
    "JUV|Kenan Yıldız|MCO|79|84|78|74|83|35|66|EA",
    "JUV|Edon Zhegrova|MD|79|84|71|76|85|25|62|EA",
    "JUV|Francisco Conceição|MD|79|87|68|73|85|36|50|EA",
    "JUV|Arkadiusz Milik|DC|79|50|82|72|77|40|67|EA",
    "JUV|Weston McKennie|MC|78|77|71|77|77|80|80|EA",
    "JUV|Mattia Perin|POR|78|78|78|71|78|78|79|EA",
    "ASM|Denis Zakaria|MCD|82|80|67|74|77|80|85|EA",
    "ASM|Lukáš Hrádecký|POR|81|83|79|64|83|83|81|EA",
    "ASM|Maghnes Akliouche|MD|80|74|70|78|83|48|62|EA",
    "ASM|Paul Pogba|MC|79|64|76|81|83|60|78|EA",
    "ASM|Alexandr Golovin|MI|79|73|76|79|82|61|66|EA",
    "ASM|Eric Dier|DFC|79|54|62|67|62|80|82|EA",
    "ASM|Thilo Kehrer|DFC|79|69|44|66|66|80|77|EA",
    "ASM|Takumi Minamino|MI|78|77|74|75|81|40|64|EA",
    "ASM|Mika Biereth|DC|78|75|78|63|72|31|76|EA",
    "ASM|Lamine Camara|MC|77|79|66|78|77|71|69|EA",
    "ASM|Vanderson|LD|77|78|62|74|77|72|71|EA",
    "ASM|Caio Henrique|LI|77|78|58|77|77|72|66|EA",
    "ASM|Folarin Balogun|DC|77|84|77|62|77|23|68|EA",
    "ASM|Philipp Köhn|POR|77|78|74|69|78|78|75|EA",
    "ASM|Jordan Teze|LD|76|77|49|69|69|76|77|EA",
    "ASM|Mohammed Salisu|DFC|76|59|36|50|54|77|80|EA",
    "ASM|Ansu Fati|MI|75|81|72|72|78|30|53|EA",
    "ASM|Christian Mawissa|DFC|75|79|31|57|64|75|74|EA",
    "B04|Patrik Schick|DC|85|72|83|71|81|38|77|EA",
    "B04|Grimaldo|MI|84|72|73|87|85|74|67|EA",
    "B04|Exequiel Palacios|MC|84|62|76|80|82|81|71|EA",
    "B04|Aleix García|MC|83|65|75|85|84|75|66|EA",
    "B04|Malik Tillman|MCO|82|84|76|77|83|65|77|EA",
    "B04|Robert Andrich|MCD|81|57|77|76|73|83|81|EA",
    "B04|Edmond Tapsoba|DFC|81|75|56|68|70|82|80|EA",
    "B04|Martin Terrier|DC|79|78|79|75|80|36|71|EA",
    "B04|Jonas Hofmann|MCO|78|64|76|78|79|64|68|EA",
    "B04|Nathan Tella|MD|78|83|75|71|80|46|60|EA",
    "B04|Loïc Badé|DFC|78|61|45|56|66|78|78|EA",
    "B04|Mark Flekken|POR|78|79|76|80|80|80|76|EA",
    "B04|Eliesse Ben Seghir|MI|76|77|73|72|79|28|62|EA",
    "B04|Ezequiel Fernández|MCD|75|70|47|67|72|70|78|EA",
    "B04|Jarell Quansah|DFC|75|70|34|59|68|74|75|EA",
    "B04|Claudio Echeverri|MCO|74|84|66|71|80|38|47|EA",
    "B04|Janis Blaswich|POR|73|73|68|65|73|73|76|EA",
    "B04|Ibrahim Maza|MCO|71|75|66|66|79|40|62|EA",
    "NAP|Kevin De Bruyne|MC|87|66|83|92|84|65|72|EA",
    "NAP|Scott McTominay|MC|85|76|82|77|80|80|85|EA",
    "NAP|Romelu Lukaku|DC|84|79|82|75|75|41|84|EA",
    "NAP|Giovanni Di Lorenzo|LD|83|84|72|73|77|79|80|EA",
    "NAP|Stanislav Lobotka|MC|83|71|69|80|82|76|71|EA",
    "NAP|Amir Rrahmani|DFC|83|69|51|60|63|84|78|EA",
    "NAP|André-Franck Zambo Anguissa|MC|82|75|75|75|79|79|85|EA",
    "NAP|Alessandro Buongiorno|DFC|82|69|45|67|65|84|79|EA",
    "NAP|Alex Meret|POR|82|81|79|74|85|83|84|EA",
    "NAP|Miguel Gutiérrez|LI|81|81|71|79|81|76|73|EA",
    "NAP|Matteo Politano|ED|81|80|78|80|83|59|55|EA",
    "NAP|David Neres|EI|81|86|76|75|86|46|61|EA",
    "NAP|Noa Lang|EI|80|80|77|73|84|50|68|EA",
    "NAP|Vanja Milinković-Savić|POR|79|79|77|84|79|79|81|EA",
    "NAP|Leonardo Spinazzola|LI|78|85|65|73|77|76|67|EA",
    "NAP|Mathías Olivera|LI|78|70|51|69|72|77|73|EA",
    "NAP|Sam Beukema|DFC|78|49|55|61|62|80|76|EA",
    "NAP|Eljif Elmas|MI|77|72|71|73|80|65|68|EA",
    "MIL|Mike Maignan|POR|87|84|83|85|88|86|84|EA",
    "MIL|Christian Pulisic|ED|84|88|82|80|86|46|65|EA",
    "MIL|Rafael Leão|EI|84|93|78|80|86|28|75|EA",
    "MIL|Adrien Rabiot|MCO|83|81|79|81|80|77|84|EA",
    "MIL|Luka Modrić|MC|83|68|74|86|86|70|62|EA",
    "MIL|Youssouf Fofana|MCD|81|68|68|75|78|79|77|EA",
    "MIL|Christopher Nkunku|MCO|81|77|79|80|82|40|59|EA",
    "MIL|Fikayo Tomori|DFC|81|81|40|60|67|82|78|EA",
    "MIL|Ruben Loftus-Cheek|MC|80|81|76|79|80|76|80|EA",
    "MIL|Pervis Estupiñán|LI|79|76|57|77|78|75|72|EA",
    "MIL|Alexis Saelemaekers|MD|79|80|67|75|81|66|63|EA",
    "MIL|Santiago Giménez|DC|79|78|80|70|77|46|69|EA",
    "MIL|Yacine Adli|MCD|78|70|69|80|78|73|68|EA",
    "MIL|Samuele Ricci|MCD|78|73|60|75|79|73|72|EA",
    "MIL|Matteo Gabbia|DFC|78|49|35|54|60|81|76|EA",
    "MIL|Pietro Terracciano|POR|78|79|75|72|82|81|78|EA",
    "MIL|Ardon Jashari|MCD|77|75|67|75|73|72|82|EA",
    "MIL|Strahinja Pavlović|DFC|76|70|43|51|64|75|83|EA",
    "PSG|Ousmane Dembélé|DC|90|91|88|83|93|50|69|EA",
    "PSG|Achraf Hakimi|LD|89|92|79|82|83|82|79|EA",
    "PSG|Vitinha|MC|89|72|80|86|90|75|70|EA",
    "PSG|Khvicha Kvaratskhelia|EI|87|86|80|83|88|58|78|EA",
    "PSG|Marquinhos|DFC|87|78|56|75|74|89|80|EA",
    "PSG|Nuno Mendes|LI|86|95|65|76|82|80|77|EA",
    "PSG|Willian Pacho|DFC|86|80|34|62|62|86|86|EA",
    "PSG|João Neves|MC|85|74|69|80|84|82|83|EA",
    "PSG|Désiré Doué|ED|85|83|80|77|90|55|74|EA",
    "PSG|Fabián Ruiz|MC|85|61|77|80|81|75|72|EA",
    "PSG|Bradley Barcola|EI|84|90|77|78|84|39|66|EA",
    "PSG|Lucas Chevalier|POR|83|84|79|73|86|85|80|EA",
    "PSG|Lucas Hernández|DFC|81|71|54|72|70|82|77|EA",
    "PSG|Warren Zaïre-Emery|MC|80|79|68|76|79|75|79|EA",
    "PSG|Gonçalo Ramos|DC|80|73|79|64|77|48|79|EA",
    "PSG|Lee Kang In|ED|79|72|75|80|82|50|64|EA",
    "PSG|Illia Zabarnyi|DFC|79|80|37|64|64|80|78|EA",
    "PSG|Lucas Beraldo|DFC|78|66|38|66|68|79|75|EA",
    "SCP|Morten Hjulmand|MCD|83|70|76|78|77|80|84|EA",
    "SCP|Pedro Gonçalves|MCO|83|77|82|83|84|63|68|EA",
    "SCP|Trincão|MCO|82|80|80|79|84|40|71|EA",
    "SCP|Gonçalo Inácio|DFC|81|77|37|71|73|82|81|EA",
    "SCP|Rui Silva|POR|81|82|78|77|84|83|81|EA",
    "SCP|Ousmane Diomande|DFC|80|80|26|51|70|79|86|EA",
    "SCP|Nuno Santos|MI|79|79|81|76|79|69|73|EA",
    "SCP|Hidemasa Morita|MC|79|68|72|76|79|73|78|EA",
    "SCP|Geny Catamo|MD|78|91|74|69|82|64|59|EA",
    "SCP|Daniel Bragança|MC|78|79|72|77|80|67|62|EA",
    "SCP|Zeno Debast|MCD|78|70|56|76|74|77|76|EA",
    "SCP|Maximiliano Araújo|MI|77|85|63|70|79|68|68|EA",
    "SCP|Matheus Reis|DFC|77|76|55|68|75|77|80|EA",
    "SCP|Eduardo Quaresma|DFC|77|82|54|66|73|78|75|EA",
    "SCP|Luis Javier Suárez|DC|77|83|77|66|75|38|78|EA",
    "SCP|Fotis Ioannidis|DC|77|77|76|62|77|35|77|EA",
    "SCP|Jeremiah St. Juste|DFC|76|92|57|65|73|76|73|EA",
    "SCP|Geovany Quenda|MD|76|85|62|71|79|41|67|EA",
    "SLB|Vangelis Pavlidis|DC|82|79|82|71|80|47|82|EA",
    "SLB|Dodi Lukébakio|MD|82|87|81|76|83|31|64|EA",
    "SLB|Nicolás Otamendi|DFC|82|60|57|64|62|83|85|EA",
    "SLB|Fredrik Aursnes|MC|80|74|71|78|80|77|82|EA",
    "SLB|Georgiy Sudakov|MCO|80|81|77|78|81|60|72|EA",
    "SLB|Anatoliy Trubin|POR|80|77|76|77|84|81|83|EA",
    "SLB|Richard Ríos|MC|79|81|70|77|82|72|82|EA",
    "SLB|Alexander Bah|LD|78|90|65|72|75|73|81|EA",
    "SLB|Bruma|EI|78|88|77|71|81|32|61|EA",
    "SLB|Tomás Araújo|DFC|78|82|30|69|72|77|79|EA",
    "SLB|António Silva|DFC|78|80|37|64|69|78|80|EA",
    "SLB|Leandro Barreiro|MC|77|80|68|69|79|73|67|EA",
    "SLB|Enzo Barrenechea|MC|77|57|69|72|75|72|71|EA",
    "SLB|Franjo Ivanović|DC|75|72|78|66|74|29|72|EA",
    "SLB|Andreas Schjelderup|EI|74|80|68|68|80|35|57|EA",
    "SLB|Amar Dedić|LD|73|83|58|68|74|66|74|EA",
    "SLB|Samuel Dahl|LI|73|83|51|68|75|65|69|EA",
    "SLB|Manu Silva|MCD|72|59|51|66|64|69|81|EA",
    "FCP|Diogo Costa|POR|84|83|78|82|86|85|83|EA",
    "FCP|Alan Varela|MCD|79|70|65|74|73|75|78|EA",
    "FCP|Samu|DC|79|79|79|58|68|36|83|EA",
    "FCP|Francisco Moura|LI|78|78|63|75|75|74|74|EA",
    "FCP|Pepê|MCO|78|85|70|72|83|52|58|EA",
    "FCP|Luuk de Jong|DC|78|40|78|72|72|55|79|EA",
    "FCP|Stephen Eustáquio|MCD|77|66|67|76|73|73|74|EA",
    "FCP|Jakub Kiwior|DFC|77|67|37|66|65|78|74|EA",
    "FCP|Gabri Veiga|MCO|76|76|75|70|77|60|68|EA",
    "FCP|Rodrigo Mora|MCO|76|77|66|74|79|40|41|EA",
    "FCP|Nehuén Pérez|DFC|76|60|37|54|55|78|77|EA",
    "FCP|Pablo Rosario|MCD|75|55|64|68|72|74|79|EA",
    "FCP|Borja Sainz|EI|75|81|75|68|79|45|63|EA",
    "FCP|Martim Fernandes|LD|75|81|51|70|74|69|65|EA",
    "FCP|Jan Bednarek|DFC|73|43|22|55|55|74|77|EA",
    "FCP|Cláudio Ramos|POR|73|78|72|64|72|75|72|EA",
    "FCP|Zaidu Sanusi|LI|72|85|37|55|63|71|67|EA",
    "FCP|Victor Froholdt|MC|71|75|63|67|72|67|68|EA",
    "AJA|Kenneth Taylor|MC|78|73|77|78|78|67|74|EA",
    "AJA|Steven Berghuis|ED|78|71|77|82|77|39|68|EA",
    "AJA|Wout Weghorst|DC|78|54|78|62|68|57|87|EA",
    "AJA|Josip Šutalo|DFC|78|77|32|62|72|78|80|EA",
    "AJA|Ko Itakura|DFC|77|75|59|61|74|77|76|EA",
    "AJA|Davy Klaassen|MC|77|47|78|73|73|73|77|EA",
    "AJA|Kasper Dolberg|DC|77|73|80|66|73|30|70|EA",
    "AJA|Oscar Gloukh|MCO|76|82|70|71|82|36|48|EA",
    "AJA|Raúl Moro|EI|76|83|65|71|81|27|49|EA",
    "AJA|Youri Baas|DFC|75|71|40|69|72|76|71|EA",
    "AJA|Remko Pasveer|POR|75|72|78|79|68|70|80|EA",
    "AJA|Mika Godts|EI|74|81|64|68|81|39|61|EA",
    "AJA|Oliver Edvardsen|EI|73|84|68|64|76|56|76|EA",
    "AJA|Youri Regeer|MC|73|75|61|72|74|69|68|EA",
    "AJA|Kian Fitz-Jim|MC|73|75|58|70|78|66|62|EA",
    "AJA|Branco van den Boomen|MC|73|39|73|81|67|62|72|EA",
    "AJA|Anton Gaaei|LD|72|81|64|63|66|64|74|EA",
    "AJA|Owen Wijndal|LI|72|78|54|70|71|67|70|EA",
    "PSV|Ivan Perišić|ED|81|75|80|81|79|69|75|EA",
    "PSV|Jerdy Schouten|MCD|80|60|59|72|76|80|73|EA",
    "PSV|Sergiño Dest|LD|79|87|60|75|83|72|72|EA",
    "PSV|Mauro Júnior|LI|79|83|66|76|81|73|59|EA",
    "PSV|Ismael Saibari|MCO|79|78|75|74|82|51|78|EA",
    "PSV|Joey Veerman|MC|79|53|72|84|75|65|71|EA",
    "PSV|Alassane Pléa|DC|78|73|78|80|80|38|69|EA",
    "PSV|Guus Til|MCO|77|79|76|72|74|64|74|EA",
    "PSV|Ryan Flamingo|DFC|77|65|64|66|68|77|82|EA",
    "PSV|Nick Olij|POR|77|82|75|62|80|81|74|EA",
    "PSV|Dennis Man|MD|76|92|74|70|77|45|71|EA",
    "PSV|Ricardo Pepi|DC|76|73|78|60|72|46|73|EA",
    "PSV|Matěj Kovář|POR|75|74|75|78|75|75|77|EA",
    "PSV|Ruben van Bommel|EI|74|87|69|65|76|25|65|EA",
    "PSV|Myron Boadu|DC|74|78|74|61|77|28|67|EA",
    "PSV|Yarek|DFC|73|64|52|64|67|75|66|EA",
    "PSV|Armando Obispo|DFC|73|70|42|60|66|72|76|EA",
    "PSV|Kiliann Sildillia|LD|73|69|30|61|68|74|71|EA",
    "FEY|Quinten Timber|MC|80|77|78|76|80|74|83|EA",
    "FEY|Sem Steijn|MCO|78|66|84|74|77|43|74|EA",
    "FEY|Hwang In Beom|MC|77|62|70|76|77|63|65|EA",
    "FEY|Cyle Larin|DC|77|70|77|68|71|28|78|EA",
    "FEY|Anis Hadj-Moussa|ED|76|80|69|67|84|29|52|EA",
    "FEY|Timon Wellenreuther|POR|76|77|74|69|76|77|73|EA",
    "FEY|Jakub Moder|MC|75|64|70|74|73|71|78|EA",
    "FEY|Givairo Read|LD|75|81|54|69|71|69|76|EA",
    "FEY|Jordan Lotomba|LD|75|75|48|65|72|71|71|EA",
    "FEY|Gernot Trauner|DFC|75|55|56|65|63|75|79|EA",
    "FEY|Tsuyoshi Watanabe|DFC|75|76|39|52|59|76|78|EA",
    "FEY|Justin Bijlow|POR|75|77|72|75|76|77|73|EA",
    "FEY|Bart Nieuwkoop|LD|74|69|62|72|71|70|78|EA",
    "FEY|Gijs Smal|LI|74|71|61|75|70|69|74|EA",
    "FEY|Thomas Beelen|DFC|74|77|43|63|68|74|77|EA",
    "FEY|Casper Tengstedt|DC|74|81|74|63|70|36|68|EA",
    "FEY|Anel Ahmedhodžić|DFC|74|72|41|59|61|74|78|EA",
    "FEY|Ayase Ueda|DC|74|74|75|58|69|28|69|EA",
    "RIV|Marcos Acuña|LI|78|76|69|77|81|71|80|EA",
    "RIV|Gonzalo Montiel|LD|78|81|63|71|77|74|80|EA",
    "RIV|Conan Ledesma|POR|78|79|75|73|79|79|78|EA",
    "RIV|Franco Armani|POR|78|73|75|69|82|78|81|EA",
    "RIV|Kevin Castaño|MC|77|76|68|76|76|72|75|EA",
    "RIV|Sebastián Driussi|DC|77|84|75|72|80|45|78|EA",
    "RIV|Lucas Martínez Quarta|DFC|77|69|60|70|70|76|84|EA",
    "RIV|Juan Fernando Quintero|MCO|77|62|76|79|81|41|54|EA",
    "RIV|Fabricio Bustos|LD|76|85|65|73|79|68|74|EA",
    "RIV|Maximiliano Salas|DC|76|81|76|68|75|47|84|EA",
    "RIV|Juan Portillo|DFC|76|79|57|66|70|73|86|EA",
    "RIV|Paulo Díaz|DFC|76|73|57|71|71|75|79|EA",
    "RIV|Facundo Colidio|DC|76|82|74|70|79|47|71|EA",
    "RIV|Miguel Borja|DC|76|76|76|68|71|41|83|EA",
    "RIV|Germán Pezzella|DFC|76|55|52|56|58|77|76|EA",
    "RIV|Maximiliano Meza|MC|75|73|72|74|78|69|73|EA",
    "RIV|Giuliano Galoppo|MC|74|73|75|72|74|70|73|EA",
    "RIV|Milton Casco|LI|74|75|67|73|77|69|74|EA",
    "BOC|Leandro Paredes|MC|78|62|70|82|79|72|74|EA",
    "BOC|Ander Herrera|MCD|78|59|71|76|77|77|74|EA",
    "BOC|Agustín Marchesín|POR|77|77|75|74|77|77|76|EA",
    "BOC|Malcom Braida|MI|76|82|69|70|76|72|78|EA",
    "BOC|Rodrigo Battaglia|DFC|76|66|65|65|71|76|79|EA",
    "BOC|Miguel Ángel Merentiel|DC|76|80|75|56|73|37|79|EA",
    "BOC|Carlos Palacios|MCO|76|83|71|73|76|27|68|EA",
    "BOC|Edinson Cavani|DC|76|52|79|68|71|51|71|EA",
    "BOC|Luis Advíncula|LD|75|92|69|70|74|68|86|EA",
    "BOC|Kevin Zenón|MI|75|83|66|75|74|64|69|EA",
    "BOC|Lautaro Blanco|LI|75|78|49|70|72|68|75|EA",
    "BOC|Tomás Belmonte|MCD|74|68|65|66|71|71|81|EA",
    "BOC|Alan Velasco|MI|74|80|69|71|77|52|63|EA",
    "BOC|Ayrton Costa|LI|74|72|46|63|65|74|75|EA",
    "BOC|Exequiel Zeballos|MD|74|88|64|66|79|30|51|EA",
    "BOC|Cristian Lema|DFC|74|31|53|58|41|74|83|EA",
    "BOC|Sergio Romero|POR|74|76|71|70|77|77|72|EA",
    "BOC|Frank Fabra|LI|73|78|68|74|74|67|75|EA",
    "RAC|Adrián Martínez|DC|78|69|78|59|72|42|84|EA",
    "RAC|Gabriel Arias|POR|77|76|75|72|76|76|76|EA",
    "RAC|Santiago Sosa|DFC|76|66|58|63|67|76|81|EA",
    "RAC|Richard Sánchez|MC|75|77|68|74|75|72|77|EA",
    "RAC|Matías Zaracho|MC|75|89|69|73|81|63|63|EA",
    "RAC|Juan Ignacio Nardoni|MC|75|74|60|72|75|70|82|EA",
    "RAC|Gastón Martirena|LD|75|84|72|69|69|71|65|EA",
    "RAC|Marcos Rojo|DFC|75|53|60|66|63|74|77|EA",
    "RAC|Gabriel Rojas|MI|74|83|60|71|75|66|71|EA",
    "RAC|Duván Vergara|EI|74|78|73|69|75|41|64|EA",
    "RAC|Agustín García Basso|DFC|74|58|52|62|63|75|76|EA",
    "RAC|Marco Di Cesare|DFC|74|61|31|51|51|74|80|EA",
    "RAC|Agustín Almendra|MC|73|68|67|69|71|67|72|EA",
    "RAC|Luciano Vietto|DC|73|80|74|71|78|44|64|EA",
    "RAC|Tomás Conechny|MI|73|85|70|65|75|33|63|EA",
    "RAC|Nazareno Colombo|DFC|73|63|39|52|54|73|83|EA",
    "RAC|Bruno Zuculini|MC|72|66|72|70|72|70|79|EA",
    "RAC|Facundo Cambeses|POR|72|74|68|64|75|75|70|EA",
    "AKL|Louis Verstraete|MCD|70|65|58|65|67|64|82|EA",
    "AKL|Hiroki Sakai|LD|70|72|53|65|64|66|77|EA",
    "AKL|Francis de Vries|LI|69|64|53|67|62|63|83|EA",
    "AKL|Guillermo May|DC|68|72|68|56|70|34|77|EA",
    "AKL|Nando Pijnaker|DFC|67|60|48|54|53|65|79|EA",
    "AKL|Dan Hall|DFC|67|81|29|46|55|64|77|EA",
    "AKL|Jake Brimmer|MC|66|73|61|68|69|58|67|EA",
    "AKL|Lachlan Brook|MD|66|84|61|58|68|36|61|EA",
    "AKL|Felipe Gallegos|MC|65|77|56|63|68|59|73|EA",
    "AKL|Logan Rogerson|MD|64|79|63|56|63|46|72|EA",
    "AKL|Sam Cosgrove|DC|63|52|64|49|56|27|77|EA",
    "AKL|Oliver Sail|POR|63|64|62|50|63|64|61|EA",
    "AKL|Cameron Howieson|MC|62|70|61|62|62|54|69|EA",
    "AKL|Callan Elliot|LD|62|76|48|56|63|55|67|EA",
    "AKL|Marlee François|MI|61|75|55|53|66|28|57|EA",
    "AKL|Jesse Randall|MI|60|78|58|53|61|31|59|EA",
    "AKL|Michael Woud|POR|60|65|50|60|63|64|56|EA",
    "AKL|Liam Gillion|MI|58|83|50|43|65|24|58|EA"
];

/* Estimated FC 26-style squads for clubs not represented in the source dataset.
   Row format: club|name|specific position|estimated OVR. */
const FC26_ESTIMATED_ROWS = [
    "MUN|André Onana|POR|83",
    "MUN|Altay Bayındır|POR|75",
    "MUN|Senne Lammens|POR|77",
    "MUN|Diogo Dalot|LD|81",
    "MUN|Matthijs de Ligt|DFC|84",
    "MUN|Lisandro Martínez|DFC|83",
    "MUN|Harry Maguire|DFC|80",
    "MUN|Noussair Mazraoui|LD|81",
    "MUN|Luke Shaw|LI|80",
    "MUN|Leny Yoro|DFC|79",
    "MUN|Bruno Fernandes|MCO|87",
    "MUN|Kobbie Mainoo|MC|82",
    "MUN|Manuel Ugarte|MCD|80",
    "MUN|Casemiro|MCD|81",
    "MUN|Amad Diallo|ED|82",
    "MUN|Bryan Mbeumo|ED|84",
    "MUN|Matheus Cunha|DC|83",
    "MUN|Benjamin Šeško|DC|82",
    "INT|Yann Sommer|POR|84",
    "INT|Josep Martínez|POR|77",
    "INT|Alessandro Bastoni|DFC|87",
    "INT|Federico Dimarco|LI|85",
    "INT|Denzel Dumfries|LD|84",
    "INT|Yann Bisseck|DFC|81",
    "INT|Francesco Acerbi|DFC|80",
    "INT|Carlos Augusto|LI|81",
    "INT|Manuel Akanji|DFC|82",
    "INT|Nicolò Barella|MC|88",
    "INT|Hakan Çalhanoğlu|MCD|87",
    "INT|Henrikh Mkhitaryan|MC|82",
    "INT|Piotr Zieliński|MC|83",
    "INT|Petar Sučić|MC|79",
    "INT|Luis Henrique|MD|78",
    "INT|Lautaro Martínez|DC|89",
    "INT|Marcus Thuram|DC|87",
    "INT|Ange-Yoan Bonny|DC|79",
    "OMR|Gerónimo Rulli|POR|83",
    "OMR|Jeffrey de Lange|POR|76",
    "OMR|Leonardo Balerdi|DFC|82",
    "OMR|Nayef Aguerd|DFC|82",
    "OMR|Benjamin Pavard|DFC|82",
    "OMR|Facundo Medina|DFC|81",
    "OMR|Emerson Palmieri|LI|80",
    "OMR|Murillo|LD|78",
    "OMR|Timothy Weah|MD|77",
    "OMR|Pierre-Emile Højbjerg|MCD|82",
    "OMR|Geoffrey Kondogbia|MCD|80",
    "OMR|Matt O'Riley|MC|80",
    "OMR|Angel Gomes|MCO|79",
    "OMR|Hamed Traorè|MCO|79",
    "OMR|Mason Greenwood|ED|84",
    "OMR|Amine Gouiri|DC|82",
    "OMR|Igor Paixão|EI|81",
    "OMR|Pierre-Emerick Aubameyang|DC|80",
    "OLY|Lucas Perri|POR|81",
    "OLY|Dominik Greif|POR|78",
    "OLY|Nicolás Tagliafico|LI|80",
    "OLY|Clinton Mata|LD|79",
    "OLY|Moussa Niakhaté|DFC|79",
    "OLY|Abner|LI|78",
    "OLY|Ainsley Maitland-Niles|LD|77",
    "OLY|Saël Kumbedi|LD|74",
    "OLY|Corentin Tolisso|MC|82",
    "OLY|Tanner Tessmann|MCD|77",
    "OLY|Tyler Morton|MC|76",
    "OLY|Nemanja Matić|MCD|76",
    "OLY|Endrick|DC|82",
    "OLY|Pavel Šulc|MCO|81",
    "OLY|Malick Fofana|EI|80",
    "OLY|Afonso Moreira|EI|77",
    "OLY|Ernest Nuamah|ED|77",
    "OLY|Martin Satriano|DC|76",
    "AHL|Mohamed El Shenawy|POR|82",
    "AHL|Mostafa Shobeir|POR|78",
    "AHL|Mohamed Hany|LD|78",
    "AHL|Rami Rabia|DFC|80",
    "AHL|Yasser Ibrahim|DFC|79",
    "AHL|Achraf Dari|DFC|77",
    "AHL|Omar Kamal|LD|76",
    "AHL|Youssef Belamri|LI|77",
    "AHL|Aliou Dieng|MCD|80",
    "AHL|Marwan Attia|MC|79",
    "AHL|Emam Ashour|MC|82",
    "AHL|Akram Tawfik|MCD|77",
    "AHL|Ahmed Sayed Zizo|ED|84",
    "AHL|Hussein El Shahat|MD|81",
    "AHL|Mahmoud Trezeguet|EI|80",
    "AHL|Taher Mohamed|EI|77",
    "AHL|Mohamed Magdy Afsha|MCO|77",
    "AHL|Wessam Abou Ali|DC|84",
    "ZAM|Mohamed Sobhi|POR|78",
    "ZAM|Mohamed Awad|POR|77",
    "ZAM|Omar Gaber|LD|77",
    "ZAM|Ahmed Fatouh|LI|78",
    "ZAM|Mahmoud Hamdy El-Wensh|DFC|79",
    "ZAM|Hossam Abdelmaguid|DFC|78",
    "ZAM|Mahmoud Bentayg|LI|76",
    "ZAM|Mohamed Ismail|DFC|75",
    "ZAM|Nabil Emad Dunga|MCD|78",
    "ZAM|Mohamed Shehata|MC|77",
    "ZAM|Abdallah El Said|MCO|79",
    "ZAM|Nasser Maher|MCO|77",
    "ZAM|Seifeddine Jaziri|DC|78",
    "ZAM|Nasser Mansy|DC|77",
    "ZAM|Sayed Abdallah|MD|75",
    "ZAM|Juan Bezerra|EI|76",
    "ZAM|Mohamed Ashraf Rouqa|MC|75",
    "ZAM|Ahmed Mostafa|MCO|75",
    "MDS|Ronwen Williams|POR|85",
    "MDS|Denis Onyango|POR|76",
    "MDS|Khuliso Mudau|LD|79",
    "MDS|Aubrey Modiba|LI|78",
    "MDS|Grant Kekana|DFC|79",
    "MDS|Mothobi Mvala|DFC|78",
    "MDS|Divine Lunga|LI|77",
    "MDS|Thapelo Morena|LD|78",
    "MDS|Teboho Mokoena|MCD|82",
    "MDS|Jayden Adams|MC|78",
    "MDS|Marcelo Allende|MC|80",
    "MDS|Themba Zwane|MCO|82",
    "MDS|Tashreeq Matthews|MI|79",
    "MDS|Arthur Sales|DC|78",
    "MDS|Iqraam Rayners|DC|81",
    "MDS|Peter Shalulile|DC|80",
    "MDS|Bathusi Aubaas|MCD|77",
    "MDS|Lucas Ribeiro|MD|83",
    "ORL|Sipho Chaine|POR|79",
    "ORL|Melusi Buthelezi|POR|75",
    "ORL|Nkosinathi Sibisi|DFC|79",
    "ORL|Olisa Ndah|DFC|78",
    "ORL|Thabiso Sesane|DFC|76",
    "ORL|Deon Hotto|LI|78",
    "ORL|Thabiso Lebitso|LD|76",
    "ORL|Thalente Mbatha|MCD|78",
    "ORL|Makhehlene Makhaula|MCD|77",
    "ORL|Patrick Maswanganyi|MCO|80",
    "ORL|Relebohile Mofokeng|ED|82",
    "ORL|Monnapule Saleng|ED|80",
    "ORL|Evidence Makgopa|DC|79",
    "ORL|Tshegofatso Mabasa|DC|80",
    "ORL|Kabelo Dlamini|MCO|77",
    "ORL|Thabiso Monyane|LD|75",
    "ORL|Miguel Timm|MC|77",
    "ORL|Tapelo Xoki|DFC|75",
    "EST|Bechir Ben Said|POR|81",
    "EST|Amanallah Memmich|POR|77",
    "EST|Mohamed Ben Ali|LD|78",
    "EST|Yassine Meriah|DFC|81",
    "EST|Mohamed Amine Tougai|DFC|80",
    "EST|Mohamed Dräger|LD|77",
    "EST|Raed Bouchniba|LD|76",
    "EST|Mohamed Amine Ben Hmida|LI|77",
    "EST|Houssem Tka|MC|79",
    "EST|Onuche Ogbelu|MCD|78",
    "EST|Roger Aholou|MCD|77",
    "EST|Yan Sasse|MD|79",
    "EST|Youcef Belaïli|EI|81",
    "EST|Elias Mokwana|ED|78",
    "EST|Rodrigo Rodrigues|DC|80",
    "EST|Hazem Mastouri|DC|78",
    "EST|Mohamed Ali Ben Romdhane|MC|79",
    "EST|Amir Rejaibi|MCO|76",
    "AKC|Conor Tracey|POR|74",
    "AKC|Nathan Garrow|POR|68",
    "AKC|Adam Mitchell|DFC|70",
    "AKC|Michael den Heijer|DFC|70",
    "AKC|Sam Brotherton|DFC|68",
    "AKC|Christian Gray|DFC|68",
    "AKC|Nathan Lobo|LI|67",
    "AKC|Akira Vilanova|LD|66",
    "AKC|Mario Ilich|MC|69",
    "AKC|Gerard Garriga|MC|70",
    "AKC|Nabil Begg|MCO|69",
    "AKC|Dylan Manickum|MCO|69",
    "AKC|Joe Lee|MC|67",
    "AKC|Max Mata|MI|66",
    "AKC|Myer Bevan|DC|70",
    "AKC|Ryan De Vries|DC|72",
    "AKC|Angus Kilkolly|DC|69",
    "AKC|Jerson Lagos|MD|67"
];

const FC26_CLUB_NAMES = {
    MCI: "Manchester City",
    LIV: "Liverpool",
    ARS: "Arsenal",
    MUN: "Manchester United",
    CHE: "Chelsea",
    RMA: "Real Madrid",
    FCB: "FC Barcelona",
    ATM: "Atlético de Madrid",
    BAY: "Bayern de Múnich",
    BVB: "Borussia Dortmund",
    B04: "Bayer Leverkusen",
    JUV: "Juventus",
    INT: "Inter de Milán",
    MIL: "AC Milan",
    NAP: "Napoli",
    PSG: "Paris Saint-Germain",
    OMR: "Olympique de Marsella",
    ASM: "Mónaco",
    OLY: "Olympique Lyonnais",
    SLB: "Benfica",
    FCP: "Oporto",
    SCP: "Sporting de Portugal",
    AJA: "Ajax",
    PSV: "PSV Eindhoven",
    FEY: "Feyenoord",
    RIV: "River Plate",
    BOC: "Boca Juniors",
    RAC: "Racing",
    AHL: "Al Ahly",
    ZAM: "Zamalek",
    MDS: "Mamelodi Sundowns",
    ORL: "Orlando Pirates",
    EST: "Espérance de Tunis",
    AKL: "Auckland FC",
    AKC: "Auckland City"
};

const FC26_POSITION_GROUPS = {
    POR: "POR",
    DFC: "DEF",
    LI: "DEF",
    LD: "DEF",
    CAI: "DEF",
    CAD: "DEF",
    MCD: "MED",
    MC: "MED",
    MCO: "MED",
    MI: "MED",
    MD: "MED",
    EI: "DEL",
    ED: "DEL",
    DC: "DEL"
};

const FC26_ESTIMATED_STAT_OFFSETS = {
    POR: [-1, -2, -8, 1, -4, 1],
    DFC: [-8, -35, -15, -17, 7, 4],
    LI: [3, -23, -8, -4, 1, -2],
    LD: [3, -23, -8, -4, 1, -2],
    CAI: [3, -23, -8, -4, 1, -2],
    CAD: [3, -23, -8, -4, 1, -2],
    MCD: [-6, -6, 1, -5, 8, 5],
    MC: [-3, -1, 5, 1, 0, 0],
    MCO: [1, 0, 5, 4, -19, -8],
    MI: [5, -1, -2, 1, -22, -6],
    MD: [5, -1, -2, 1, -22, -6],
    EI: [7, 1, 0, 4, -31, -9],
    ED: [7, 1, 0, 4, -31, -9],
    DC: [-3, 2, -4, -1, -30, 2]
};

function normalizeFC26Name(name) {
    return String(name)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

const FC26_LEGACY_NAME_ALIASES = new Map([
    ["Vini Jr.", "Vini"],
    ["Alisson", "Alisson Becker"],
    ["Gianluigi Donnarumma", "G. Donnarumma"],
    ["Antoine Griezmann", "A. Griezmann"],
    ["Mohamed Salah", "M. Salah"],
    ["Harry Kane", "H. Kane"],
    ["Erling Haaland", "E. Haaland"],
    ["Robert Lewandowski", "Lewandowski"],
    ["Pedri", "Pedri González"],
    ["Frenkie de Jong", "F. de Jong"],
    ["Wojciech Szczęsny", "Szczęsny"],
    ["Joan García", "Joan Garcia"],
    ["Julián Alvarez", "Julian Alvarez"],
    ["K. Kvaratskhelia", "K. Kvaratskhelia"],
    ["Khvicha Kvaratskhelia", "K. Kvaratskhelia"],
    ["Lautaro Martínez", "Lautaro"],
    ["Rafael Leão", "R. Leão"],
    ["Ousmane Dembélé", "O. Dembélé"],
    ["Rodrygo", "G. Rodrygo"],
    ["Joshua Kimmich", "J. Kimmich"],
    ["Jamal Musiala", "J. Musiala"],
    ["Alexis Mac Allister", "A. Mac Allister"],
    ["Federico Valverde", "F. Valverde"],
    ["Nicolò Barella", "N. Barella"],
    ["Mikel Merino", "M. Merino"],
    ["Declan Rice", "D. Rice"],
    ["Marc Cucurella", "M. Cucurella"],
    ["Bruno Fernandes", "B. Fernandes"],
    ["Achraf Hakimi", "A. Hakimi"],
    ["Enzo Fernández", "E. Fernandez"],
    ["Cole Palmer", "C. Palmer"],
    ["Phil Foden", "P. Foden"],
    ["Willian Pacho", "Willian Pancho"],
    ["Ter Stegen", "Marc-André ter Stegen"],
    ["Carvajal", "Dani Carvajal"]
].map(([sourceName, legacyName]) => [normalizeFC26Name(sourceName), normalizeFC26Name(legacyName)]));

function getEstimatedFC26Stats(position, ovr, name) {
    const offsets = FC26_ESTIMATED_STAT_OFFSETS[position];
    if (!offsets) {
        throw new Error(`Posición FC 26 no reconocida: ${position}`);
    }

    const seed = Array.from(name).reduce((total, character) => total + character.charCodeAt(0), 0);
    return offsets.map((offset, index) => {
        const variation = ((seed + index * 7) % 5) - 2;
        return Math.max(30, Math.min(99, ovr + offset + variation));
    });
}

function addFC26PlayerRow(row, isEstimated) {
    const values = row.split("|");
    const [teamAbbr, name, specificPos, rawOvr] = values;
    const ovr = Number(rawOvr);
    const clubName = FC26_CLUB_NAMES[teamAbbr];
    const legacyPos = FC26_POSITION_GROUPS[specificPos];
    const stats = isEstimated
        ? getEstimatedFC26Stats(specificPos, ovr, name)
        : values.slice(4, 10).map(Number);
    const sourceLabel = isEstimated ? "Estimación estilo EA SPORTS FC 26" : "Valoraciones FC 26";

    if (!clubName || !legacyPos || !Number.isInteger(ovr) || stats.length !== 6 ||
        stats.some(value => !Number.isFinite(value) || value < 0 || value > 99)) {
        throw new Error(`Registro FC 26 inválido: ${row}`);
    }

    const nameKey = normalizeFC26Name(name);
    const matchKey = FC26_LEGACY_NAME_ALIASES.get(nameKey) || nameKey;
    const existing = playerByName.get(matchKey);
    const photo = existing && existing.img
        ? existing.img
        : 'images/sin-foto.svg';
    const playerData = {
        name,
        pos: legacyPos,
        position: specificPos,
        specificPos,
        team: teamAbbr,
        teamAbbr,
        clubAbbr: teamAbbr,
        clubName,
        fcOvr: ovr,
        ratingSource: sourceLabel,
        foto: photo,
        img: photo,
        fifaStats: {}
    };

    if (specificPos === "POR") {
        const [sal, par, saq, ref, vel, posi] = stats;
        Object.assign(playerData, {
            sal, par, saq, ref, vel, posi,
            gkStats: { SAL: sal, PAR: par, SAQ: saq, REF: ref, VEL: vel, POS: posi },
            fifaStats: { SAL: sal, PAR: par, SAQ: saq, REF: ref, VEL: vel, POS: posi }
        });
    } else {
        const [pac, sho, pas, reg, def, phy] = stats;
        Object.assign(playerData, {
            pac, sho, pas, reg, def, phy,
            rit: pac,
            tir: sho,
            fis: phy,
            fifaStats: { RIT: pac, TIR: sho, PAS: pas, REG: reg, DEF: def, FIS: phy }
        });
    }

    if (existing) {
        Object.assign(existing, playerData);
        playerByName.set(nameKey, existing);
    } else {
        const newPlayer = {
            id: nextFC26PlayerId++,
            rep: Math.max(100, (ovr - 60) * 100),
            priceBasic: 0,
            pricePrem: 0,
            ...playerData
        };
        PLAYERS_DB.push(newPlayer);
        playerByName.set(nameKey, newPlayer);
    }
}

let nextFC26PlayerId = 8000;
const playerByName = new Map(PLAYERS_DB.map(player => [normalizeFC26Name(player.name), player]));
FC26_PLAYER_ROWS.forEach(row => addFC26PlayerRow(row, false));
FC26_ESTIMATED_ROWS.forEach(row => addFC26PlayerRow(row, true));

function calcPlayerOVR(p) {
    let ovr = 50;
    if (p.pos === 'DEL') {
        const score = (p.pac * 0.15) + (p.sho * 0.40) + (p.pas * 0.30) + (p.phy * 0.15) + 5;
        ovr = Math.round(score);
    } else if (p.pos === 'MED') {
        const attScore = (p.pas * 0.40) + (p.sho * 0.30) + (p.pac * 0.15) + (p.phy * 0.15) + 6;
        const defScore = (p.pas * 0.30) + (p.def * 0.45) + (p.phy * 0.15) + (p.pac * 0.10) + 6;
        ovr = Math.round(Math.max(attScore, defScore));
    } else if (p.pos === 'DEF') {
        const cbScore = (p.def * 0.55) + (p.phy * 0.25) + (p.pac * 0.15) + (p.pas * 0.05) + 2;
        const fbScore = (p.pac * 0.35) + (p.def * 0.30) + (p.pas * 0.20) + (p.phy * 0.15) + 2;
        ovr = Math.round(Math.max(cbScore, fbScore));
    } else if (p.pos === 'POR') {
        // Stats de portero: SAL, PAR, SAQ, REF, VEL, POS
        const score = (p.sal + p.par + p.saq + p.ref + p.vel + p.posi) / 6;
        ovr = Math.round(score);
    }
    return Math.max(50, Math.min(99, ovr)); // Limitar entre 50 y 99
}

// Media de un jugador de la base de datos: la de FC 26 si la tiene; si no, la calculada
function getBaseOVR(p) {
    return Number.isFinite(p.fcOvr) ? p.fcOvr : calcPlayerOVR(p);
}

// Calcular precios dinámicamente en base a su OVR (calidad) y reputación
PLAYERS_DB.forEach(p => {
    const ovr = getBaseOVR(p);
    let basePrice, premPrice;

    // Curva de precios exponencial por OVR
    if (ovr >= 93) { basePrice = 200000000; premPrice = 15000; }
    else if (ovr >= 90) { basePrice = 100000000 + (ovr - 90) * 30000000; premPrice = 9000 + (ovr - 90) * 2000; }
    else if (ovr >= 85) { basePrice = 40000000 + (ovr - 85) * 12000000; premPrice = 4000 + (ovr - 85) * 1000; }
    else if (ovr >= 80) { basePrice = 12000000 + (ovr - 80) * 5600000; premPrice = 1500 + (ovr - 80) * 500; }
    else if (ovr >= 75) { basePrice = 4000000 + (ovr - 75) * 1600000; premPrice = 500 + (ovr - 75) * 200; }
    else if (ovr >= 70) { basePrice = 1500000 + (ovr - 70) * 500000; premPrice = 150 + (ovr - 70) * 70; }
    else { basePrice = 500000 + Math.max(0, ovr - 60) * 100000; premPrice = 50 + Math.max(0, ovr - 60) * 10; }

    // Multiplicador de reputación
    let repMultiplier = 1.0;
    if (p.rep >= 5000) repMultiplier = 2.5;
    else if (p.rep >= 4000) repMultiplier = 2.0;
    else if (p.rep >= 3000) repMultiplier = 1.6;
    else if (p.rep >= 2000) repMultiplier = 1.3;
    else if (p.rep >= 800) repMultiplier = 1.15;
    else if (p.rep >= 400) repMultiplier = 1.05;

    p.priceBasic = Math.round(basePrice * repMultiplier);
    p.pricePrem = Math.round(premPrice * repMultiplier);
});

// Inicializar DB 
PLAYERS_DB.forEach(p => {
    p.ovr = getBaseOVR(p);
    p.morale = 100;
    p.con = 100;
    p.injuryMatches = 0;
});

// Immutable lookup indexes are built once; roster ownership is checked per render.
const PLAYERS_BY_ID = new Map(PLAYERS_DB.map(player => [player.id, player]));
const PLAYER_SEARCH_INDEX = new Map(PLAYERS_DB.map(player => [player.id, normalizeSearch(player.name)]));
const PLAYERS_BY_POSITION = new Map();
PLAYERS_DB.forEach(player => {
    const positionPlayers = PLAYERS_BY_POSITION.get(player.pos) || [];
    positionPlayers.push(player);
    PLAYERS_BY_POSITION.set(player.pos, positionPlayers);
});

/* =========================================================================
   EQUIPOS IA (LA LIGA TUSSI)
   ========================================================================= */
const AI_TEAMS = [
    { name: "Madrid Kings", ovr: 88, c1: "#ffffff", c2: "#e2e8f0", shape: "shape-shield" },
    { name: "Catalunya AC", ovr: 87, c1: "#b91c1c", c2: "#1d4ed8", shape: "shape-shield" },
    { name: "Atletico Titan", ovr: 85, c1: "#ef4444", c2: "#ffffff", shape: "shape-circle" },
    { name: "Basque Lions", ovr: 82, c1: "#dc2626", c2: "#ffffff", shape: "shape-hexagon" },
    { name: "Sevilla Sur", ovr: 80, c1: "#ffffff", c2: "#dc2626", shape: "shape-shield" },
    { name: "Valencia Bats", ovr: 78, c1: "#ffffff", c2: "#0f172a", shape: "shape-circle" },
    { name: "Galicia CF", ovr: 76, c1: "#60a5fa", c2: "#ffffff", shape: "shape-shield" },
    { name: "Betis Norte", ovr: 75, c1: "#16a34a", c2: "#ffffff", shape: "shape-circle" },
    { name: "Villarreal Sun", ovr: 74, c1: "#eab308", c2: "#ca8a04", shape: "shape-shield" },
    { name: "Real Sebastian", ovr: 73, c1: "#1d4ed8", c2: "#ffffff", shape: "shape-circle" },
    { name: "Celta Sky", ovr: 71, c1: "#93c5fd", c2: "#ffffff", shape: "shape-shield" },
    { name: "Mallorca Red", ovr: 70, c1: "#ef4444", c2: "#0f172a", shape: "shape-hexagon" },
    { name: "Osasuna Bulls", ovr: 68, c1: "#991b1b", c2: "#1e293b", shape: "shape-shield" },
    { name: "Alaves Blue", ovr: 67, c1: "#1e3a8a", c2: "#ffffff", shape: "shape-circle" },
    { name: "Rayo Thunder", ovr: 66, c1: "#ffffff", c2: "#dc2626", shape: "shape-shield" },
    { name: "Getafe Light", ovr: 65, c1: "#2563eb", c2: "#1e40af", shape: "shape-circle" },
    { name: "Las Palmas FC", ovr: 64, c1: "#fde047", c2: "#1e293b", shape: "shape-shield" },
    { name: "Granada City", ovr: 63, c1: "#b91c1c", c2: "#ffffff", shape: "shape-hexagon" },
    { name: "Cadiz Yellows", ovr: 62, c1: "#facc15", c2: "#1e3a8a", shape: "shape-shield" }
];

function initLeague() {
    let league = [{ name: state.team.name, isUser: true, pld: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }];
    AI_TEAMS.forEach(ai => league.push({ name: ai.name, isUser: false, ovr: ai.ovr, pld: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, badge: ai }));
    return league;
}

/* =========================================================================
   SISTEMA DE ALERTAS Y SEGURIDAD DOM
   ========================================================================= */
window.showAlert = function (msg) {
    const alertModal = document.getElementById('custom-alert');
    if (alertModal) {
        document.getElementById('alert-message').textContent = msg;
        alertModal.classList.remove('hidden');
    } else {
        alert(msg); // Fallback por si falta el HTML
    }
}
window.closeAlert = function () {
    const alertModal = document.getElementById('custom-alert');
    if (alertModal) alertModal.classList.add('hidden');
}

let confirmCallback = null;
window.showConfirm = function (msg, callback) {
    const confirmModal = document.getElementById('custom-confirm');
    if (confirmModal) {
        document.getElementById('confirm-message').textContent = msg;
        confirmCallback = callback;
        confirmModal.classList.remove('hidden');
    } else {
        if (confirm(msg)) callback(); // Fallback por si falta el HTML
    }
}
window.closeConfirm = function (result) {
    const confirmModal = document.getElementById('custom-confirm');
    if (confirmModal) confirmModal.classList.add('hidden');
    if (result && confirmCallback) confirmCallback();
}

/* =========================================================================
   SISTEMA DE LIMPIEZA DE NaNs (VITAL PARA CUENTAS ANTIGUAS)
   ========================================================================= */
let state = null;

/* Genera una plantilla inicial aleatoria: 1 POR, 4 DEF, 3 MED, 3 DEL (de jugadores base, rep=0) */
function generateRandomInitialRoster() {
    const basePlayers = PLAYERS_DB.filter(p => p.rep <= 800);
    const byPos = { POR: [], DEF: [], MED: [], DEL: [] };
    basePlayers.forEach(p => { if (byPos[p.pos]) byPos[p.pos].push(p); });

    // Mezclar cada pool aleatoriamente (Fisher-Yates)
    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
    shuffle(byPos.POR); shuffle(byPos.DEF); shuffle(byPos.MED); shuffle(byPos.DEL);

    const picked = [
        ...byPos.POR.slice(0, 1),
        ...byPos.DEF.slice(0, 4),
        ...byPos.MED.slice(0, 3),
        ...byPos.DEL.slice(0, 3)
    ];

    return picked.map(p => JSON.parse(JSON.stringify(p)));
}

function cleanState(s) {
    if (!s) return null;

    // Convertir todo a números seguros para borrar los NaNs
    if (!s.stats) s.stats = {};
    s.stats.wins = isNaN(parseInt(s.stats.wins)) ? 0 : parseInt(s.stats.wins);
    s.stats.draws = isNaN(parseInt(s.stats.draws)) ? 0 : parseInt(s.stats.draws);
    s.stats.losses = isNaN(parseInt(s.stats.losses)) ? 0 : parseInt(s.stats.losses);
    s.stats.matches = isNaN(parseInt(s.stats.matches)) ? 0 : parseInt(s.stats.matches);
    s.stats.rep = isNaN(parseInt(s.stats.rep)) ? 0 : parseInt(s.stats.rep);
    s.stats.matchday = isNaN(parseInt(s.stats.matchday)) ? 1 : Math.max(1, parseInt(s.stats.matchday));
    s.stats.goals = isNaN(parseInt(s.stats.goals)) ? 0 : parseInt(s.stats.goals);
    s.stats.trophies = isNaN(parseInt(s.stats.trophies)) ? 0 : parseInt(s.stats.trophies);

    // Economía
    if (!s.economy) s.economy = { coins: 50000000, premium: 0 };
    if (isNaN(parseInt(s.economy.coins))) s.economy.coins = 50000000;
    if (isNaN(parseInt(s.economy.premium))) s.economy.premium = 0;

    // Liga y Equipos IA
    if (!s.league || s.league.length < 20) {
        s.league = [{ name: s.team ? s.team.name : "Tú", isUser: true, pld: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }];
        AI_TEAMS.forEach(ai => s.league.push({ name: ai.name, isUser: false, ovr: ai.ovr, pld: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, badge: ai }));
    } else {
        s.league.forEach(t => { if (!t.isUser && !t.badge) t.badge = AI_TEAMS.find(a => a.name === t.name) || AI_TEAMS[0]; });
    }

    // Las partidas antiguas guardan rutas de fotos que nunca han existido
    if (Array.isArray(s.roster)) {
        s.roster.forEach(p => { if (p?.img?.startsWith?.('assets/players/')) p.img = 'images/sin-foto.svg'; });
    }

    if (!s.flags) s.flags = { canTrain: true, canTalk: true };
    if (!s.settings) s.settings = { volMusic: 0.05, volSfx: 0.5 };
    if (!s.playedTeams || !Array.isArray(s.playedTeams)) s.playedTeams = [];
    if (!s.history) s.history = {};
    if (!s.activeBets) s.activeBets = [];
    if (!s.betHistory) s.betHistory = [];
    if (!s.pvpStats) s.pvpStats = { matches: 0, wins: 0, draws: 0, losses: 0, gf: 0, ga: 0, pts: 0 };
    if (!s.nextFixtures) s.nextFixtures = [];
    if (!s.friends) s.friends = [];
    if (!s.friendRequests) s.friendRequests = [];

    // Sistema Competitivo
    if (!s.competitive) {
        s.competitive = {
            rank: 'Novato',
            subrank: 1, // 1 a 3 (I, II, III). 1 = Novato I, 2 = Novato II, etc.
            points: 0,
            history: [] // Historial de partidos
        };
    }

    // Plantilla a prueba de errores
    if (!Array.isArray(s.roster)) s.roster = [];
    s.roster = s.roster.filter(Boolean);
    const emptyRoster = s.roster.length === 0;
    if (s.roster.length < 11) {
        // Completar hasta 11 sin tocar los jugadores que ya tiene el club
        const ownedIds = new Set(s.roster.map(p => p.id));
        const extras = [...generateRandomInitialRoster(), ...generateRandomInitialRoster()];
        for (const p of extras) {
            if (s.roster.length >= 11) break;
            if (ownedIds.has(p.id)) continue;
            ownedIds.add(p.id);
            s.roster.push(p);
        }
    }
    s.roster.forEach(p => {
        if (p.con === undefined) p.con = 100;
        if (p.morale === undefined) p.morale = 100;
        if (p.injuryMatches === undefined) p.injuryMatches = 0;
        clampAttributes(p);
    });

    if (emptyRoster || !Array.isArray(s.lineup) || s.lineup.length !== 11) {
        s.lineup = s.roster.slice(0, 11).map(p => p.id);
    } else {
        // Vaciar los puestos de jugadores que ya no están o que aparecen dos veces
        const rosterIds = new Set(s.roster.map(p => p.id));
        s.lineup = s.lineup.map((id, i, all) => rosterIds.has(id) && all.indexOf(id) === i ? id : null);
    }
    if (!s.formation) s.formation = '4-4-2';

    // Asegurar estructura del escudo del equipo de usuario
    if (s.team && !s.team.shape) {
        s.team.shape = "shape-shield";
        s.team.c1 = s.team.color || "#e11d48";
        s.team.c2 = "#1e293b";
    }
    if (s.team && !s.team.pattern) {
        s.team.pattern = "diagonal";
    }

    // Forzar creación de calendario si no lo hay
    if (s.team && s.nextFixtures.length === 0) {
        generateFixtures(s);
    }

    return s;
}

window.onload = () => {
    const cookiesModal = document.getElementById('modal-cookies');
    if (!localStorage.getItem('inafuma_cookies') && cookiesModal) cookiesModal.classList.remove('hidden');

    if (typeof initBgMusic === 'function') {
        initBgMusic();
    }

    // Escuchar cambios de autenticación de Firebase
    auth.onAuthStateChanged(async (user) => {
        if (user) {
            await openUserSession(user);
            return;
        }
        if (state) return; // Cierre de sesión: logout() ya recarga la página
        routeView();
    });
};

// Carga la partida de la cuenta. Si la lectura falla NO se crea una partida nueva:
// así un fallo de conexión nunca puede sobrescribir la partida guardada.
let stateUid = null;        // Cuenta a la que pertenece `state`
let authNameHint = null;    // Nombre escrito en el formulario (con mayúsculas y acentos)
let sessionLoad = null;     // Carga en curso, para no leer dos veces a la vez

function openUserSession(user) {
    if (state && stateUid === user.uid) return Promise.resolve(true);
    if (sessionLoad && sessionLoad.uid === user.uid) return sessionLoad.promise;

    const promise = loadUserSession(user).finally(() => { sessionLoad = null; });
    sessionLoad = { uid: user.uid, promise };
    return promise;
}

async function loadUserSession(user) {
    const name = authNameHint || user.displayName || (user.email ? user.email.split('@')[0] : 'Manager');
    try {
        const ref = db.collection('users').doc(user.uid);
        const doc = await ref.get();
        if (doc.exists) {
            state = cleanState(doc.data());
            if (!state.auth) state.auth = { user: name };
        } else {
            const newState = cleanState({ auth: { user: name }, team: null, economy: { coins: 50000000, premium: 0 } });
            await ref.set(JSON.parse(JSON.stringify(newState)));
            state = newState;
        }
        stateUid = user.uid;
    } catch (err) {
        console.error('Error al cargar la partida:', err);
        state = null;
        stateUid = null;
        routeView();
        showConfirm('No se ha podido cargar tu partida. Tus datos guardados no se han tocado. ¿Quieres intentarlo otra vez?', () => openUserSession(user));
        return false;
    }
    connectPvpSocket(); // Conectado desde el principio para recibir retos de amigos
    routeView();
    return true;
}

// Otros jugadores escriben en estos campos (solicitudes de amistad). Se guardan aparte
// con arrayUnion/arrayRemove para que guardar la partida no los borre.
const SHARED_STATE_FIELDS = ['friends', 'friendRequests'];

function saveState() {
    if (!state || !state.team) return;
    const user = auth.currentUser;
    if (user && user.uid === stateUid) {
        try {
            // Verify integrity before saving
            if (isNaN(state.economy.coins) || state.economy.coins < 0) state.economy.coins = 0;
            if (isNaN(state.economy.premium) || state.economy.premium < 0) state.economy.premium = 0;
            
            const data = JSON.parse(JSON.stringify(state));
            const ownFields = Object.keys(data).filter(field => !SHARED_STATE_FIELDS.includes(field));
            db.collection('users').doc(user.uid).set(data, { mergeFields: ownFields })
                .catch(err => console.error('Error al guardar en Firestore:', err));
        } catch (e) {
            console.error("Critical error in saveState:", e);
        }
    }
    updateUI();
}

window.acceptCookies = function () {
    localStorage.setItem('inafuma_cookies', 'true');
    const cookiesModal = document.getElementById('modal-cookies');
    if (cookiesModal) cookiesModal.classList.add('hidden');
    if (typeof initBgMusic === 'function') initBgMusic();
}

/* =========================================================================
   SISTEMA DE LOGIN, REGISTRO Y CLUB
   ========================================================================= */
window.toggleAuth = function (mode) {
    document.getElementById('login-form').classList.toggle('hidden', mode !== 'login');
    document.getElementById('register-form').classList.toggle('hidden', mode !== 'register');

    const tabLogin = document.getElementById('tab-login');
    const tabReg = document.getElementById('tab-register');

    if (tabLogin && tabReg) {
        tabLogin.className = mode === 'login' ? "flex-1 pb-2 text-white border-b-2 border-yellow-400 font-bold text-xs uppercase transition" : "flex-1 pb-2 text-sky-400 hover:text-white font-bold text-xs uppercase transition cursor-pointer";
        tabReg.className = mode === 'register' ? "flex-1 pb-2 text-white border-b-2 border-yellow-400 font-bold text-xs uppercase transition" : "flex-1 pb-2 text-sky-400 hover:text-white font-bold text-xs uppercase transition cursor-pointer";
    }
}

document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const rawUser = document.getElementById('reg-user').value;
    const user = getAuthUsername(rawUser);
    const pass = document.getElementById('reg-pass').value;
    const email = getAuthEmail(rawUser);

    if (!user || !email) {
        return showAlert('Por favor ingresa un nombre de usuario válido sin espacios especiales.');
    }

    authNameHint = user;
    auth.createUserWithEmailAndPassword(email, pass)
        .then((cred) => {
            initBgMusic();
            return openUserSession(cred.user);
        })
        .catch((err) => {
            if (err.code === 'auth/email-already-in-use') showAlert('El usuario ya existe.');
            else if (err.code === 'auth/weak-password') showAlert('La contraseña debe tener al menos 6 caracteres.');
            else showAlert('Error al registrar: ' + err.message);
        });
});

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const rawUser = document.getElementById('log-user').value;
    const u = getAuthUsername(rawUser);
    const p = document.getElementById('log-pass').value;
    const email = getAuthEmail(rawUser);

    if (!u || !email) {
        return showAlert('Por favor ingresa tu nombre de usuario válido.');
    }

    authNameHint = u;
    auth.signInWithEmailAndPassword(email, p)
        .then((cred) => {
            initBgMusic();
            return openUserSession(cred.user);
        })
        .catch((err) => {
            if ([
                'auth/user-not-found',
                'auth/wrong-password',
                'auth/invalid-credential',
                'auth/invalid-login-credentials',
                'auth/missing-password'
            ].includes(err.code)) {
                showAlert('Usuario/Contraseña incorrectos.');
            }
            else showAlert('Error al iniciar sesión: ' + err.message);
        });
});

// Creador Visual de Escudos (Seguro)
window.updatePreviewBadge = function () {
    const shapeEl = document.getElementById('set-shape');
    const c1El = document.getElementById('set-c1');
    const c2El = document.getElementById('set-c2');
    const badgeEl = document.getElementById('preview-badge');
    const nameEl = document.getElementById('set-team');
    const patternEl = document.getElementById('set-pattern');

    if (!badgeEl) return;

    const shape = shapeEl ? shapeEl.value : 'shape-shield';
    const c1 = c1El ? c1El.value : '#e11d48';
    const c2 = c2El ? c2El.value : '#1e293b';
    const name = nameEl ? nameEl.value : 'CLUB';
    const pattern = patternEl ? patternEl.value : 'diagonal';

    let bg = '';
    if (pattern === 'diagonal') bg = `linear-gradient(135deg, ${c1} 50%, ${c2} 50%)`;
    else if (pattern === 'vertical') bg = `linear-gradient(90deg, ${c1} 50%, ${c2} 50%)`;
    else if (pattern === 'horizontal') bg = `linear-gradient(180deg, ${c1} 50%, ${c2} 50%)`;
    else if (pattern === 'solid') bg = c1;
    else if (pattern === 'gradient') bg = `linear-gradient(180deg, ${c1}, ${c2})`;

    badgeEl.className = `w-24 h-28 club-badge text-sm shadow-lg ${shape}`;
    badgeEl.style.background = bg;
    badgeEl.textContent = name.substring(0, 4).toUpperCase();
}

const teamInput = document.getElementById('set-team');
if (teamInput) teamInput.addEventListener('input', updatePreviewBadge);

document.getElementById('setup-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const shapeEl = document.getElementById('set-shape');
    const c1El = document.getElementById('set-c1');
    const c2El = document.getElementById('set-c2');

    state.team = {
        name: document.getElementById('set-team').value,
        manager: document.getElementById('set-manager').value,
        shape: shapeEl ? shapeEl.value : 'shape-shield',
        c1: c1El ? c1El.value : '#e11d48',
        c2: c2El ? c2El.value : '#1e293b',
        pattern: document.getElementById('set-pattern') ? document.getElementById('set-pattern').value : 'diagonal',
        icon: ''
    };
    state.league = initLeague();

    // Initialize empty roster — will be filled by starter pack
    state.roster = [];
    state.lineup = [];

    generateFixtures(state);

    if (!state.inbox) state.inbox = [];
    addEmail('Directiva', 'Bienvenido a LaLiga Tussi', `Míster ${state.team.manager}, la temporada consta de 38 jornadas (Ida y Vuelta). Abre tu sobre inicial para conocer a tu plantilla.`);
    initBgMusic();

    // Generate starter pack (14 players) and show reveal animation
    const starterCards = generateStarterPackCards();
    // Split into sobres of 4-4-4-2 for dramatic reveal (like 4 sobres: 4+4+4+2)
    const sobres = [];
    const bonuses = [];
    for (let i = 0; i < starterCards.length; i += 4) {
        sobres.push(starterCards.slice(i, i + 4));
        bonuses.push([]); // No bonuses for starter pack
    }

    grantPackContents(sobres, bonuses);
    setStarterLineup();
    saveState();
    startPackReveal(sobres, bonuses, true, routeView);
});

function setStarterLineup() {
    // Pick the first 11 in position order: 1 POR, 4 DEF, 4 MED, 2 DEL
    const por = state.roster.filter(p => p.pos === 'POR').slice(0, 1);
    const def = state.roster.filter(p => p.pos === 'DEF').slice(0, 4);
    const med = state.roster.filter(p => p.pos === 'MED').slice(0, 4);
    const del = state.roster.filter(p => p.pos === 'DEL').slice(0, 2);
    const xi = [...por, ...def, ...med, ...del];
    state.lineup = xi.map(p => p.id);

    // Ensure we have 11
    if (state.lineup.length < 11) {
        const remaining = state.roster.filter(p => !state.lineup.includes(p.id));
        while (state.lineup.length < 11 && remaining.length > 0) {
            state.lineup.push(remaining.shift().id);
        }
    }
}

window.logout = function () { auth.signOut().then(() => { state = null; location.reload(); }).catch(err => console.error('Error al cerrar sesión:', err)); }

// Abrir Ajustes
// Lleva al formulario de la portada con la pestaña elegida
window.goToLandingForm = function (mode) {
    toggleAuth(mode);
    document.getElementById('portada-inicio').scrollIntoView();
    document.getElementById(mode === 'login' ? 'log-user' : 'reg-user').focus({ preventScroll: true });
}

window.openSettings = function () {
    showSubpage('settings');
}

// Update Volume
window.updateVolume = function (type, val) {
    if (state) {
        if (!state.settings) state.settings = { volMusic: 0.05, volSfx: 0.5 };
        const volume = parseFloat(val);
        if (type === 'music') {
            state.settings.volMusic = volume;
        } else if (type === 'sfx') {
            state.settings.volSfx = volume;
        }
        saveState();
    }
    if (type === 'music') applyMusicVolume(parseFloat(val));
}
window.closeSettings = function () {
    document.getElementById('modal-settings').classList.add('hidden');
}

/* --- Simulation Speed Control --- */
const SIM_SPEED_MAP = { slow: 700, medium: 350, fast: 100 };
let simSpeedMs = 350;
let simSpeedLevel = 3;

window.updateSimSpeed = function (val) {
    simSpeedLevel = parseInt(val);
    simSpeedMs = { 1: 700, 2: 500, 3: 350, 4: 200, 5: 100 }[simSpeedLevel] || 350;
    // If a local match is running, restart the intervals with new speed
    if (matchState && matchState.interval) {
        clearInterval(matchState.interval);
        runMatchLoop(matchState._targetMinute || 90);
    }
    if (matchState && matchState.pitchInterval) {
        animatePitchTokens();
    }
}

window.toggleProfileMenu = function () { document.getElementById('profile-dropdown').classList.toggle('hidden'); }

window.showSubpage = function (id) {
    closeSubpage();
    const page = document.getElementById('page-' + id);
    if (!page) return;
    page.classList.remove('hidden');
    if (id === 'settings') {
        const s = (state && state.settings) ? state.settings : { volMusic: 0.05, volSfx: 0.5 };
        const musicSlider = document.getElementById('setting-music');
        const sfxSlider = document.getElementById('setting-sfx');
        if (musicSlider) musicSlider.value = s.volMusic;
        if (sfxSlider) sfxSlider.value = s.volSfx;
    }
    if (id === 'stats') {
        document.getElementById('stat-goals').textContent = state.stats.goals;
        document.getElementById('stat-matches').textContent = state.stats.matches;
        document.getElementById('stat-trophies').textContent = state.stats.trophies;
        document.getElementById('stat-wins').textContent = state.stats.wins;
        document.getElementById('stat-draws').textContent = state.stats.draws;
        document.getElementById('stat-losses').textContent = state.stats.losses;
    }
    // Ranked
    if (state && state.competitive && document.getElementById('comp-rank-name')) {
        document.getElementById('comp-rank-name').textContent = `${state.competitive.rank} ${'I'.repeat(state.competitive.subrank)}`;
        document.getElementById('comp-rank-points-text').textContent = `${state.competitive.points} / 100 PTS`;
        document.getElementById('comp-rank-progress-bar').style.width = `${state.competitive.points}%`;

        const historyContainer = document.getElementById('comp-match-history');
        if (!state.competitive.history || state.competitive.history.length === 0) {
            historyContainer.innerHTML = `
            <div>
                <div class="text-3xl mb-2 opacity-50">⚽</div>
                Aún no has jugado partidos clasificatorios
            </div>`;
        } else {
            // Render actual history
            historyContainer.innerHTML = '';
            historyContainer.classList.remove('items-center', 'justify-center', 'text-slate-500'); // Remove empty state centering
            historyContainer.classList.add('space-y-4'); // better spacing for list

            state.competitive.history.forEach((match) => {
                const isWin = match.result === 'win';
                const isDraw = match.result === 'draw';

                let resultClass = 'text-red-400';
                let resultText = 'DERROTA';
                if (isWin) { resultClass = 'text-green-400'; resultText = 'VICTORIA'; }
                else if (isDraw) { resultClass = 'text-yellow-400'; resultText = 'EMPATE'; }

                const pointsSign = match.pointsChange > 0 ? '+' : '';
                const pointsClass = match.pointsChange > 0 ? 'text-green-500' : (match.pointsChange < 0 ? 'text-red-500' : 'text-slate-400');

                // Formatear fecha
                const d = new Date(match.date);
                const dateStr = `${d.getDate()}/${d.getMonth() + 1} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;

                historyContainer.innerHTML += `
                    <div class="flex items-center justify-between p-3 bg-[var(--ui-bg)] rounded-lg border border-[var(--ui-line)]">
                        <div class="flex items-center gap-4">
                            <div class="font-bold ${resultClass} text-xs w-20">${resultText}</div>
                            <div class="text-white font-gaming text-sm">${match.myGoals} - ${match.oppGoals}</div>
                            <div class="text-slate-400 text-xs truncate max-w-[120px] md:max-w-[200px]">vs ${escapeHTML(match.opponentName)}</div>
                        </div>
                        <div class="text-right flex flex-col items-end">
                            <div class="font-bold text-sm ${pointsClass}">${pointsSign}${match.pointsChange} PTS</div>
                            <div class="text-[12px] text-slate-500">${dateStr}</div>
                        </div>
                    </div>
                `;
            });
        }
    }
}
window.closeSubpage = function () { document.querySelectorAll('.subpage-container').forEach(el => el.classList.add('hidden')); }

function routeView() {
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
    if (!state) document.getElementById('view-landing').classList.remove('hidden');
    else if (!state.team) document.getElementById('view-setup').classList.remove('hidden');
    else {
        // Ir directamente al dashboard (modo local por defecto)
        currentGameMode = 'local';
        document.getElementById('app-layout').classList.remove('hidden');
        updateUI();
        const savedTab = localStorage.getItem('inafuma_active_tab') || 'dash';
        switchTab(savedTab);
    }
}

/* =========================================================================
   SELECCIÓN DE MODO DE JUEGO (LOCAL / MULTIJUGADOR)
   ========================================================================= */
let currentGameMode = null;
let pvpSocket = null;
let pvpRoomId = null;
let pvpSide = null; // 'home' o 'away'
let pvpMatchFinished = false;
let pvpEditingTactics = false; // true mientras se hacen cambios en el descanso online
let pvpOpponentBadge = null;
let localMatchActive = false; // true desde que empieza un partido local hasta que se sale de él

window.showPlayModeSelect = function () {
    // Mostrar la pantalla de selección de modo al pulsar JUGAR
    document.getElementById('app-layout').classList.add('hidden');
    document.getElementById('view-mode-select').classList.remove('hidden');
}

window.closeModeSelect = function () {
    // Volver al dashboard desde la selección de modo
    document.getElementById('view-mode-select').classList.add('hidden');
    document.getElementById('app-layout').classList.remove('hidden');
}

window.selectGameMode = function (mode) {
    currentGameMode = mode;
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));

    if (mode === 'local') {
        // Modo carrera contra IA — iniciar partido directamente
        document.getElementById('app-layout').classList.remove('hidden');
        updateUI();
        startMatch();
    } else if (mode === 'multiplayer-normal' || mode === 'multiplayer-ranked') {
        // Modo PvP — conectar al servidor y buscar rival
        document.getElementById('app-layout').classList.remove('hidden');
        startMultiplayerSearch(mode);
    }
}

/* =========================================================================
   MULTIPLAYER — Cliente Socket.io
   ========================================================================= */
const PVP_SERVER_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:3001'
    : 'https://inafumaybeben1.onrender.com';

let pvpSearchMode = null;      // Modo que se está buscando, o null
let outgoingInvite = false;    // true mientras un amigo no responde a nuestro reto

// Datos del equipo que necesita el servidor para jugar
function getPvpTeamPayload() {
    return {
        teamName: state.team.name,
        managerName: state.team.manager,
        roster: getStartingXI(),
        lineup: state.lineup,
        badge: { shape: state.team.shape, c1: state.team.c1, c2: state.team.c2, pattern: state.team.pattern }
    };
}

// Devuelve el motivo por el que no se puede jugar, o null si la alineación es válida
function getLineupProblem() {
    const players = state.lineup.map(id => state.roster.find(p => p.id === id)).filter(Boolean);
    if (players.length < 11) return 'Plantilla incompleta. Asigna a 11 titulares en Tácticas.';
    const injured = players.find(p => p.injuryMatches > 0);
    if (injured) return `${injured.name} está lesionado. Cámbialo en Tácticas antes de jugar.`;
    const suspended = players.find(p => p.suspension > 0);
    if (suspended) return `${suspended.name} está sancionado. Cámbialo en Tácticas antes de jugar.`;
    return null;
}

function joinPvpLobby() {
    document.getElementById('pvp-search-status').textContent = 'Buscando rival...';
    pvpSocket.emit('join_lobby', { ...getPvpTeamPayload(), mode: pvpSearchMode });
}

// Una única conexión por sesión: sirve para retos de amigos y para buscar partido
function connectPvpSocket() {
    if (pvpSocket || typeof io !== 'function') return;
    pvpSocket = io(PVP_SERVER_URL, { transports: ['websocket', 'polling'] });
    bindPvpMatchEvents(pvpSocket);
    bindInviteEvents(pvpSocket);
    pvpSocket.on('connect', () => {
        if (auth.currentUser) pvpSocket.emit('register_user', { uid: auth.currentUser.uid, username: state.auth.user });
        if (pvpSearchMode) joinPvpLobby();
    });
}

// Corta la conexión (el servidor nos saca de la cola o del partido) y abre una nueva
function resetPvpSocket() {
    if (pvpSocket) {
        pvpSocket.off();
        pvpSocket.disconnect();
        pvpSocket = null;
    }
    pvpSearchMode = null;
    outgoingInvite = false;
    connectPvpSocket();
}

function startMultiplayerSearch(mode) {
    const problem = getLineupProblem();
    if (problem) {
        routeView();
        return showAlert(problem);
    }
    cancelOutgoingInvite();
    document.getElementById('pvp-searching-overlay').classList.remove('hidden');
    document.getElementById('pvp-search-status').textContent = 'Conectando al servidor...';
    pvpSearchMode = mode;
    if (pvpSocket && pvpSocket.connected) joinPvpLobby();
    else connectPvpSocket();
}

// Eventos del partido online. Se conectan una sola vez por conexión.
function bindPvpMatchEvents(pvpSocket) {

    // PVP match state (mirrors local matchState structure)
    let pvpMatchState = {
        stats: { hPoss: 50, aPoss: 50, hShots: 0, aShots: 0, hSot: 0, aSot: 0, hCorners: 0, aCorners: 0, hXG: 0, aXG: 0 },
        events: [],
        pitchTokens: [],
        pitchInterval: null
    };
    let pvpPitchPhase = 'neutral';
    let pvpPitchPhaseTimer = 0;

    /* --- PVP Pitch Token Functions (mirrored from local) --- */
    function pvpInitPitchTokens() {
        const tokensDiv = document.getElementById('pvp-fm-pitch-tokens');
        if (!tokensDiv) return;
        tokensDiv.innerHTML = '';
        pvpMatchState.pitchTokens = [];

        const homePositions = [
            { x: 5, y: 50 },
            { x: 15, y: 20 }, { x: 15, y: 40 }, { x: 15, y: 60 }, { x: 15, y: 80 },
            { x: 30, y: 25 }, { x: 30, y: 45 }, { x: 30, y: 55 }, { x: 30, y: 75 },
            { x: 42, y: 35 }, { x: 42, y: 65 }
        ];
        const awayPositions = [
            { x: 95, y: 50 },
            { x: 85, y: 20 }, { x: 85, y: 40 }, { x: 85, y: 60 }, { x: 85, y: 80 },
            { x: 70, y: 25 }, { x: 70, y: 45 }, { x: 70, y: 55 }, { x: 70, y: 75 },
            { x: 58, y: 35 }, { x: 58, y: 65 }
        ];

        homePositions.forEach((pos, i) => {
            const token = document.createElement('div');
            token.className = 'fm-pitch-token fm-pitch-token-home';
            token.innerHTML = `<span class="fm-pitch-token-number">${i + 1}</span>`;
            token.style.left = pos.x + '%';
            token.style.top = pos.y + '%';
            tokensDiv.appendChild(token);
            pvpMatchState.pitchTokens.push({ el: token, baseX: pos.x, baseY: pos.y, side: 'home' });
        });

        awayPositions.forEach((pos, i) => {
            const token = document.createElement('div');
            token.className = 'fm-pitch-token fm-pitch-token-away';
            token.innerHTML = `<span class="fm-pitch-token-number">${i + 1}</span>`;
            token.style.left = pos.x + '%';
            token.style.top = pos.y + '%';
            tokensDiv.appendChild(token);
            pvpMatchState.pitchTokens.push({ el: token, baseX: pos.x, baseY: pos.y, side: 'away' });
        });
    }

    function pvpAnimatePitchTokens() {
        if (pvpMatchState.pitchInterval) clearInterval(pvpMatchState.pitchInterval);
        pvpMatchState.pitchInterval = setInterval(() => {
            const ball = document.getElementById('pvp-fm-pitch-ball');

            if (pvpPitchPhaseTimer > 0) pvpPitchPhaseTimer--;
            if (pvpPitchPhaseTimer <= 0 && pvpPitchPhase !== 'neutral') pvpPitchPhase = 'neutral';

            let ballX, ballY;
            const hPoss = pvpMatchState.stats.hPoss || 50;

            if (pvpPitchPhase === 'home-goal') {
                ballX = 96 + Math.random() * 3; ballY = 44 + Math.random() * 12;
            } else if (pvpPitchPhase === 'away-goal') {
                ballX = 1 + Math.random() * 3; ballY = 44 + Math.random() * 12;
            } else if (pvpPitchPhase === 'home-attack') {
                ballX = 62 + Math.random() * 28; ballY = 20 + Math.random() * 60;
            } else if (pvpPitchPhase === 'away-attack') {
                ballX = 10 + Math.random() * 28; ballY = 20 + Math.random() * 60;
            } else if (pvpPitchPhase === 'home-corner') {
                ballX = 94 + Math.random() * 4; ballY = Math.random() < 0.5 ? 3 + Math.random() * 6 : 91 + Math.random() * 6;
            } else if (pvpPitchPhase === 'away-corner') {
                ballX = 2 + Math.random() * 4; ballY = Math.random() < 0.5 ? 3 + Math.random() * 6 : 91 + Math.random() * 6;
            } else {
                const possWeight = (hPoss - 50) / 50;
                ballX = 50 + possWeight * 25 + (Math.random() - 0.5) * 28;
                ballY = 15 + Math.random() * 70;
            }
            ballX = Math.max(1, Math.min(99, ballX));
            ballY = Math.max(3, Math.min(97, ballY));

            if (ball) { ball.style.left = ballX + '%'; ball.style.top = ballY + '%'; }

            let homeBlockX = 0, awayBlockX = 0;
            const possShift = (hPoss - 50) * 0.18;
            homeBlockX += possShift; awayBlockX -= possShift;
            const isGoalPhase = pvpPitchPhase === 'home-goal' || pvpPitchPhase === 'away-goal';
            if (pvpPitchPhase === 'home-attack' || pvpPitchPhase === 'home-goal' || pvpPitchPhase === 'home-corner') {
                homeBlockX += 15; awayBlockX -= 8;
            } else if (pvpPitchPhase === 'away-attack' || pvpPitchPhase === 'away-goal' || pvpPitchPhase === 'away-corner') {
                awayBlockX -= 15; homeBlockX += 8;
            }

            pvpMatchState.pitchTokens.forEach((t) => {
                const isGK = t.baseY === 50 && (t.baseX === 5 || t.baseX === 95);
                const isAttacker = t.side === 'home' ? (t.baseX >= 42) : (t.baseX <= 58);
                let newX, newY;

                if (isGK) {
                    if (t.side === 'home') { newX = 4 + (Math.random() - 0.5) * 3; newY = 45 + Math.random() * 10; }
                    else { newX = 96 + (Math.random() - 0.5) * 3; newY = 45 + Math.random() * 10; }
                    if ((pvpPitchPhase === 'away-goal' && t.side === 'home') || (pvpPitchPhase === 'home-goal' && t.side === 'away')) {
                        newY += (ballY - newY) * 0.5;
                    }
                } else if (isGoalPhase && isAttacker) {
                    const attackingSide = pvpPitchPhase === 'home-goal' ? 'home' : 'away';
                    if (t.side === attackingSide) {
                        newX = ballX + (Math.random() - 0.5) * 12; newY = ballY + (Math.random() - 0.5) * 18;
                    } else {
                        const goalX = t.side === 'home' ? 10 : 90;
                        newX = goalX + (Math.random() - 0.5) * 14; newY = 30 + Math.random() * 40;
                    }
                } else {
                    const shift = t.side === 'home' ? homeBlockX : awayBlockX;
                    const jitterX = (Math.random() - 0.5) * 4; const jitterY = (Math.random() - 0.5) * 5;
                    newX = t.baseX + shift + jitterX; newY = t.baseY + jitterY;
                    const distToBall = Math.sqrt(Math.pow(newX - ballX, 2) + Math.pow(newY - ballY, 2));
                    let pullFactor;
                    if (pvpPitchPhase.includes('attack') || pvpPitchPhase.includes('corner')) {
                        pullFactor = distToBall < 25 ? 0.25 : 0.1;
                    } else { pullFactor = distToBall < 20 ? 0.15 : 0.05; }
                    newX += (ballX - newX) * pullFactor; newY += (ballY - newY) * pullFactor;
                }
                if (!isGoalPhase) {
                    if (t.side === 'home') newX = Math.min(newX, 78);
                    else newX = Math.max(newX, 22);
                }
                newX = Math.max(1, Math.min(99, newX)); newY = Math.max(3, Math.min(97, newY));
                t.el.style.left = newX + '%'; t.el.style.top = newY + '%';
            });
        }, 1800);
    }

    function pvpStopPitchAnimation() {
        if (pvpMatchState.pitchInterval) { clearInterval(pvpMatchState.pitchInterval); pvpMatchState.pitchInterval = null; }
    }

    function pvpUpdateMatchStatsUI(s) {
        const hp = document.getElementById('pvp-fm-stat-poss-home'); if (hp) hp.textContent = s.hPoss + '%';
        const ap = document.getElementById('pvp-fm-stat-poss-away'); if (ap) ap.textContent = s.aPoss + '%';
        const bph = document.getElementById('pvp-fm-bar-poss-h'); if (bph) bph.style.width = s.hPoss + '%';
        const bpa = document.getElementById('pvp-fm-bar-poss-a'); if (bpa) bpa.style.width = s.aPoss + '%';

        const sh_ = document.getElementById('pvp-fm-stat-shots-home'); if (sh_) sh_.textContent = s.hShots;
        const sa_ = document.getElementById('pvp-fm-stat-shots-away'); if (sa_) sa_.textContent = s.aShots;
        const totalS = s.hShots + s.aShots || 1;
        const bsh = document.getElementById('pvp-fm-bar-shots-h'); if (bsh) bsh.style.width = ((s.hShots / totalS) * 100) + '%';
        const bsa = document.getElementById('pvp-fm-bar-shots-a'); if (bsa) bsa.style.width = ((s.aShots / totalS) * 100) + '%';

        const soth = document.getElementById('pvp-fm-stat-sot-home'); if (soth) soth.textContent = s.hSot || 0;
        const sota = document.getElementById('pvp-fm-stat-sot-away'); if (sota) sota.textContent = s.aSot || 0;
        const totalSot = (s.hSot || 0) + (s.aSot || 0) || 1;
        const bsoth = document.getElementById('pvp-fm-bar-sot-h'); if (bsoth) bsoth.style.width = (((s.hSot || 0) / totalSot) * 100) + '%';
        const bsota = document.getElementById('pvp-fm-bar-sot-a'); if (bsota) bsota.style.width = (((s.aSot || 0) / totalSot) * 100) + '%';

        const xgh = document.getElementById('pvp-fm-stat-xg-home'); if (xgh) xgh.textContent = (s.hXG || 0).toFixed(2);
        const xga = document.getElementById('pvp-fm-stat-xg-away'); if (xga) xga.textContent = (s.aXG || 0).toFixed(2);
        const totalXG = (s.hXG || 0) + (s.aXG || 0) || 1;
        const bxgh = document.getElementById('pvp-fm-bar-xg-h'); if (bxgh) bxgh.style.width = (((s.hXG || 0) / totalXG) * 100) + '%';
        const bxga = document.getElementById('pvp-fm-bar-xg-a'); if (bxga) bxga.style.width = (((s.aXG || 0) / totalXG) * 100) + '%';

        const ch = document.getElementById('pvp-fm-stat-corners-home'); if (ch) ch.textContent = s.hCorners || 0;
        const ca = document.getElementById('pvp-fm-stat-corners-away'); if (ca) ca.textContent = s.aCorners || 0;
        const totalC = (s.hCorners || 0) + (s.aCorners || 0) || 1;
        const bch = document.getElementById('pvp-fm-bar-corners-h'); if (bch) bch.style.width = (((s.hCorners || 0) / totalC) * 100) + '%';
        const bca = document.getElementById('pvp-fm-bar-corners-a'); if (bca) bca.style.width = (((s.aCorners || 0) / totalC) * 100) + '%';
    }

    function pvpRenderMatchEvents(filter) {
        const list = document.getElementById('pvp-fm-events-list');
        if (!list) return;
        const filtered = pvpMatchState.events.filter(e => filter === 'home' ? e.side === 'home' : e.side === 'away');
        if (filtered.length === 0) {
            list.innerHTML = '<div class="text-slate-500 text-[12px] text-center mt-4 italic">Sin eventos aún</div>';
            return;
        }
        list.innerHTML = filtered.map(e => `
            <div class="fm-event-item">
                <span class="fm-event-icon">${e.icon}</span>
                <span class="fm-event-text">${e.text}</span>
                <span class="fm-event-min">${e.min}'</span>
            </div>
        `).join('');
        // Store events globally for tab switching 
        window._pvpEvents = pvpMatchState.events;
    }

    pvpSocket.on('connect_error', () => {
        document.getElementById('pvp-search-status').textContent = 'Error: Servidor no disponible';
    });

    // El servidor no acepta la alineación u otro dato: salir de la búsqueda y explicarlo
    pvpSocket.on('match_error', (data) => {
        pvpSearchMode = null;
        outgoingInvite = false;
        document.getElementById('pvp-searching-overlay').classList.add('hidden');
        routeView();
        showAlert(data.message);
    });

    // Se corta la conexión a mitad de partido: el servidor ya lo ha cerrado
    pvpSocket.on('disconnect', () => {
        if (!pvpRoomId || pvpMatchFinished) return;
        pvpMatchFinished = true;
        pvpStopPitchAnimation();
        showPvpPostMatch('CONEXIÓN PERDIDA', 'Se ha cortado la conexión con el servidor y el partido se ha cerrado.');
    });

    function showPvpPostMatch(result, detail) {
        document.getElementById('pvp-halftime-actions').classList.add('hidden');
        document.getElementById('pvp-post-match').classList.remove('hidden');
        document.getElementById('pvp-result-text').textContent = result;
        document.getElementById('pvp-rewards-text').textContent = detail;
    }

    pvpSocket.on('lobby_waiting', (data) => {
        document.getElementById('pvp-search-status').textContent = data.message;
    });

    // ---- PARTIDO ENCONTRADO ----
    pvpSocket.on('match_start', (data) => {
        pvpRoomId = data.roomId;
        pvpSide = data.you;
        pvpMatchFinished = false;
        pvpSearchMode = null;
        outgoingInvite = false;
        pending1v1Invite = null;
        currentGameMode = data.mode || currentGameMode;
        document.getElementById('modal-1v1-invite').classList.add('hidden');
        document.getElementById('modal-match-speed').classList.add('hidden');
        document.getElementById('app-layout').classList.add('hidden');
        closeAlert();
        closeSubpage();

        document.getElementById('pvp-searching-overlay').classList.add('hidden');

        document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
        document.getElementById('pvp-match-modal').classList.remove('hidden');
        document.getElementById('pvp-halftime-actions').classList.add('hidden');
        document.getElementById('pvp-post-match').classList.add('hidden');
        setNowPlayingVisibility();

        // Re-enable halftime talk buttons for the new match
        const pvpBtnM = document.getElementById('pvp-btn-talk-motivar');
        const pvpBtnB = document.getElementById('pvp-btn-talk-bronca');
        [pvpBtnM, pvpBtnB].forEach(btn => {
            if (!btn) return;
            btn.disabled = false;
            btn.classList.remove('fm-dugout-btn-disabled');
        });
        if (pvpBtnM) pvpBtnM.onclick = function () { pvpHalftimeAction('animar'); };
        if (pvpBtnB) pvpBtnB.onclick = function () { pvpHalftimeAction('bronca'); };

        // Reset state
        pvpMatchState.stats = { hPoss: 50, aPoss: 50, hShots: 0, aShots: 0, hSot: 0, aSot: 0, hCorners: 0, aCorners: 0, hXG: 0, aXG: 0 };
        pvpMatchState.events = [];
        window._pvpEvents = [];
        pvpPitchPhase = 'neutral';
        pvpPitchPhaseTimer = 0;

        // Header data
        document.getElementById('pvp-home-name').textContent = data.homeName;
        document.getElementById('pvp-away-name').textContent = data.awayName;
        document.getElementById('pvp-home-score').textContent = '0';
        document.getElementById('pvp-away-score').textContent = '0';
        document.getElementById('pvp-match-progress').style.width = '0%';
        document.getElementById('pvp-match-time').textContent = "0'";
        document.getElementById('pvp-match-narrative').innerHTML = '';

        // FM panel team labels
        const statHomeLbl = document.getElementById('pvp-fm-stat-home-name');
        const statAwayLbl = document.getElementById('pvp-fm-stat-away-name');
        if (statHomeLbl) statHomeLbl.textContent = data.homeName;
        if (statAwayLbl) statAwayLbl.textContent = data.awayName;
        const evtTabHome = document.getElementById('pvp-fm-evt-tab-home');
        const evtTabAway = document.getElementById('pvp-fm-evt-tab-away');
        if (evtTabHome) evtTabHome.textContent = data.homeName;
        if (evtTabAway) evtTabAway.textContent = data.awayName;
        const pitchLblH = document.getElementById('pvp-fm-pitch-label-home');
        const pitchLblA = document.getElementById('pvp-fm-pitch-label-away');
        if (pitchLblH) pitchLblH.textContent = data.homeName;
        if (pitchLblA) pitchLblA.textContent = data.awayName;

        // Badges (FM-style)
        const myBadge = { shape: state.team.shape, c1: state.team.c1, c2: state.team.c2, pattern: state.team.pattern };
        const oppBadge = data.opponentBadge || { shape: 'shape-shield', c1: '#666', c2: '#333' };
        pvpOpponentBadge = oppBadge;

        if (pvpSide === 'home') {
            document.getElementById('pvp-home-shield').innerHTML = getBadgeHTML(data.homeName, myBadge.shape, myBadge.c1, myBadge.c2, 'w-8 h-10 text-[12px]', myBadge.pattern);
            document.getElementById('pvp-away-shield').innerHTML = getBadgeHTML(data.awayName, oppBadge.shape, oppBadge.c1, oppBadge.c2, 'w-8 h-10 text-[12px]', oppBadge.pattern);
        } else {
            document.getElementById('pvp-home-shield').innerHTML = getBadgeHTML(data.homeName, oppBadge.shape, oppBadge.c1, oppBadge.c2, 'w-8 h-10 text-[12px]', oppBadge.pattern);
            document.getElementById('pvp-away-shield').innerHTML = getBadgeHTML(data.awayName, myBadge.shape, myBadge.c1, myBadge.c2, 'w-8 h-10 text-[12px]', myBadge.pattern);
        }

        // Render formation panels — use real opponent roster if available from server
        const myPlayers = getStartingXI().map(p => ({ name: p.name, pos: p.pos, ovr: getPlayerOVR(p), img: p.img || '' }));
        let oppPlayers;
        if (data.opponentRoster && data.opponentRoster.length > 0) {
            // Use real opponent roster sent by server (with lineup filter if available)
            let oppRosterFull = data.opponentRoster;
            if (data.opponentLineup && data.opponentLineup.length === 11) {
                const lineupPlayers = data.opponentLineup.map(id => oppRosterFull.find(p => p.id === id)).filter(Boolean);
                oppPlayers = lineupPlayers.length >= 11 ? lineupPlayers : oppRosterFull.slice(0, 11);
            } else {
                oppPlayers = oppRosterFull.slice(0, 11);
            }
            oppPlayers = oppPlayers.map(p => ({ name: p.name, pos: p.pos, ovr: p.ovr || calcPlayerOVR(p), img: p.img || '' }));
        } else {
            oppPlayers = generateAIPlayers(pvpSide === 'home' ? data.awayName : data.homeName, pvpSide === 'home' ? data.awayOvr : data.homeOvr);
        }
        const homeColor = pvpSide === 'home' ? (myBadge.c1 || '#2563eb') : (oppBadge.c1 || '#2563eb');
        const awayColor = pvpSide === 'home' ? (oppBadge.c1 || '#dc2626') : (myBadge.c1 || '#dc2626');

        if (pvpSide === 'home') {
            renderFormationPanel('pvp-fm-formation-home', myPlayers, homeColor);
            renderFormationPanel('pvp-fm-formation-away', oppPlayers, awayColor);
        } else {
            renderFormationPanel('pvp-fm-formation-home', oppPlayers, homeColor);
            renderFormationPanel('pvp-fm-formation-away', myPlayers, awayColor);
        }

        pvpRenderMatchEvents('home');
        pvpInitPitchTokens();
        pvpAnimatePitchTokens();

        const dugNarr = document.getElementById('pvp-fm-dugout-narrative');
        if (dugNarr) dugNarr.innerHTML = '<div class="text-blue-400 text-[12px]">Conectado. Esperando inicio...</div>';

        pvpUpdateMatchStatsUI(pvpMatchState.stats);
    });

    // ---- KICKOFF ----
    pvpSocket.on('match_kickoff', (data) => {
        const logDiv = document.getElementById('pvp-match-narrative');
        logDiv.innerHTML += `<div class='text-blue-400 font-bold'>${data.message}</div>`;
        logDiv.scrollTop = logDiv.scrollHeight;
        const dugNarr = document.getElementById('pvp-fm-dugout-narrative');
        if (dugNarr) dugNarr.innerHTML = '<div class="text-blue-400 text-[12px]">Partido en curso...</div>';
    });

    // ---- TICK DEL PARTIDO ----
    pvpSocket.on('match_tick', (data) => {
        document.getElementById('pvp-match-time').textContent = data.min + "'";
        document.getElementById('pvp-home-score').textContent = data.homeGoals;
        document.getElementById('pvp-away-score').textContent = data.awayGoals;
        document.getElementById('pvp-match-progress').style.width = data.progress + '%';

        pvpMatchState.stats = data.stats;

        // Set pitch phase from server
        if (data.pitchPhase && data.pitchPhase !== 'neutral') {
            pvpPitchPhase = data.pitchPhase;
            pvpPitchPhaseTimer = data.pitchPhase.includes('goal') ? 4 : 2;
        }

        // Events
        if (data.eventType === 'home_goal') {
            const scorer = data.narrative.replace(/^.*perfecta de |^.*jugada de /i, '').replace(/\.$/, '') || 'Jugador';
            pvpMatchState.events.push({ min: data.min, icon: '⚽', text: `GOL — ${escapeHTML(scorer)}`, side: 'home' });
            triggerGoalPopup({
                type: 'GOAL',
                team: 'home',
                scorer: scorer,
                assist: null,
                minute: data.min,
                newScore: `${data.homeGoals} - ${data.awayGoals}`,
                badgeHTML: document.getElementById('pvp-home-shield') ? document.getElementById('pvp-home-shield').innerHTML : ''
            });
        } else if (data.eventType === 'away_goal') {
            const scorer = data.narrative.replace(/^.*perfecta de |^.*jugada de /i, '').replace(/\.$/, '') || 'Jugador';
            pvpMatchState.events.push({ min: data.min, icon: '⚽', text: `GOL — ${escapeHTML(scorer)}`, side: 'away' });
            triggerGoalPopup({
                type: 'GOAL',
                team: 'away',
                scorer: scorer,
                assist: null,
                minute: data.min,
                newScore: `${data.homeGoals} - ${data.awayGoals}`,
                badgeHTML: document.getElementById('pvp-away-shield') ? document.getElementById('pvp-away-shield').innerHTML : ''
            });
        }
        if (data.card) {
            const isRed = data.card.type === 'red';
            pvpMatchState.events.push({ min: data.min, icon: isRed ? '🟥' : '🟨', text: isRed ? 'Tarjeta roja' : 'Tarjeta amarilla', side: data.card.side });
        }

        // Narrativa
        const logDiv = document.getElementById('pvp-match-narrative');
        let cssClass = '';
        if (data.eventType === 'home_goal') cssClass = 'text-green-400 font-bold';
        else if (data.eventType === 'away_goal') cssClass = 'text-red-400 font-bold';
        logDiv.innerHTML += `<div><span class="text-slate-500">${data.min}'</span> - <span class="${cssClass}">${escapeHTML(data.narrative.split(' - ').slice(1).join(' - ') || data.narrative)}</span></div>`;
        logDiv.scrollTop = logDiv.scrollHeight;

        pvpUpdateMatchStatsUI(data.stats);
        pvpRenderMatchEvents('home');
    });

    // ---- DESCANSO ----
    pvpSocket.on('match_halftime', (data) => {
        pvpStopPitchAnimation();
        document.getElementById('pvp-halftime-actions').classList.remove('hidden');
        const logDiv = document.getElementById('pvp-match-narrative');
        logDiv.innerHTML += `<div class="mt-4"><strong class="text-yellow-400 font-bold">${data.narrative}</strong></div>`;
        logDiv.scrollTop = logDiv.scrollHeight;
        pvpMatchState.events.push({ min: 45, icon: '⏱', text: 'Descanso', side: 'home' });
        pvpRenderMatchEvents('home');
        const dugNarr = document.getElementById('pvp-fm-dugout-narrative');
        if (dugNarr) dugNarr.innerHTML = '<div class="text-yellow-400 text-[12px] font-bold">Medio tiempo — elige tus acciones en el dugout.</div>';
    });

    pvpSocket.on('halftime_response', (data) => {
        const logDiv = document.getElementById('pvp-match-narrative');
        logDiv.innerHTML += `<div class="text-blue-400 mt-2 text-xs italic">${escapeHTML(data.message)}</div>`;
        logDiv.scrollTop = logDiv.scrollHeight;
        if (data.error) showAlert(escapeHTML(data.message));
        // Tras la charla hay que poder pulsar todavía "Jugar 2ª parte"
        if (data.ready) document.getElementById('pvp-halftime-actions').classList.add('hidden');
    });

    // Cambios de cualquiera de los dos equipos en el descanso
    pvpSocket.on('match_lineup', (data) => {
        const isMine = data.side === pvpSide;
        const color = (isMine ? state.team : pvpOpponentBadge)?.c1 || (data.side === 'home' ? '#2563eb' : '#dc2626');
        renderFormationPanel(data.side === 'home' ? 'pvp-fm-formation-home' : 'pvp-fm-formation-away', data.roster, color);
        data.changes.forEach(c => {
            pvpMatchState.events.push({ min: 45, icon: '🔄', text: escapeHTML(`Entra ${c.in}, sale ${c.out}`), side: data.side });
        });
        pvpRenderMatchEvents(data.side);
    });

    pvpSocket.on('match_resume', (data) => {
        pvpReturnToMatch();
        document.getElementById('pvp-halftime-actions').classList.add('hidden');
        const logDiv = document.getElementById('pvp-match-narrative');
        logDiv.innerHTML += `<div class="mt-4"><strong class="text-white">${data.message}</strong></div>`;
        logDiv.scrollTop = logDiv.scrollHeight;
        const dugNarr = document.getElementById('pvp-fm-dugout-narrative');
        if (dugNarr) dugNarr.innerHTML = '<div class="text-blue-400 text-[12px]">Segunda parte en juego...</div>';
        pvpAnimatePitchTokens();
    });

    // ---- FIN DEL PARTIDO ----
    pvpSocket.on('match_result', (data) => {
        pvpReturnToMatch();
        pvpStopPitchAnimation();
        document.getElementById('pvp-post-match').classList.remove('hidden');
        document.getElementById('pvp-halftime-actions').classList.add('hidden');

        const logDiv = document.getElementById('pvp-match-narrative');
        logDiv.innerHTML += `<div class="mt-4 text-white font-bold uppercase border-t border-[var(--ui-line)] pt-2">${data.walkover ? 'El rival ha abandonado el partido.' : 'Fin del tiempo reglamentario.'}</div>`;
        logDiv.scrollTop = logDiv.scrollHeight;

        const rewards = data.yourRewards;
        let resultText = '';
        if (data.walkover) resultText = '🏆 ¡VICTORIA POR ABANDONO!';
        else if (rewards.result === 'win') resultText = '🏆 ¡VICTORIA!';
        else if (rewards.result === 'draw') resultText = '🤝 EMPATE';
        else resultText = '💔 DERROTA';

        document.getElementById('pvp-result-text').textContent = resultText;
        document.getElementById('pvp-rewards-text').innerHTML = `+€${(rewards.coins / 1000000).toFixed(1)}M | +${rewards.pts} PTS | REP: ${rewards.rep > 0 ? '+' : ''}${rewards.rep}`;

        const dugNarr = document.getElementById('pvp-fm-dugout-narrative');
        if (dugNarr) dugNarr.innerHTML = '<div class="text-amber-400 text-[12px] font-bold">Partido finalizado.</div>';

        pvpMatchFinished = true;

        // Los retos entre amigos son amistosos: no dan premios ni cuentan en las estadísticas
        if (data.friendly) {
            document.getElementById('pvp-rewards-text').textContent = 'Partido amistoso: sin premios ni puntos.';
            return;
        }

        if (rewards.result === 'win') state.stats.wins++;
        else if (rewards.result === 'draw') state.stats.draws++;
        else state.stats.losses++;
        state.stats.matches++;
        state.stats.goals += rewards.goalsScored;
        state.economy.coins += rewards.coins;
        state.stats.rep = Math.max(0, state.stats.rep + rewards.rep);

        // --- Actualizar estadísticas PVP online ---
        const myGF = (data.you === 'home') ? data.homeGoals : data.awayGoals;
        const myGA = (data.you === 'home') ? data.awayGoals : data.homeGoals;
        if (!state.pvpStats) state.pvpStats = { matches: 0, wins: 0, draws: 0, losses: 0, gf: 0, ga: 0, pts: 0 };
        state.pvpStats.matches++;
        state.pvpStats.gf += myGF;
        state.pvpStats.ga += myGA;
        if (rewards.result === 'win') { state.pvpStats.wins++; state.pvpStats.pts += 3; }
        else if (rewards.result === 'draw') { state.pvpStats.draws++; state.pvpStats.pts += 1; }
        else { state.pvpStats.losses++; }

        // --- Ranked Match Logic ---
        if (currentGameMode === 'multiplayer-ranked') {
            const ptsChange = calculateRankPoints(state.competitive.rank, state.competitive.subrank, rewards.result);
            processRankUpdate(state, ptsChange);

            // Add match to history
            state.competitive.history.unshift({
                opponentName: data.you === 'home' ? data.awayName : data.homeName,
                result: rewards.result,
                myGoals: myGF,
                oppGoals: myGA,
                pointsChange: ptsChange,
                date: new Date().toISOString()
            });

            // Keep history limited to 20 matches max
            if (state.competitive.history.length > 20) {
                state.competitive.history.pop();
            }

            // Also show points change in rewards text
            const ptsSign = ptsChange > 0 ? '+' : '';
            document.getElementById('pvp-rewards-text').innerHTML += ` | RANK: <span class="${ptsChange >= 0 ? 'text-green-400' : 'text-red-400'}">${ptsSign}${ptsChange} PTS</span>`;
        }

        // --- Condición Física y Lesiones Post-Partido (PvP) ---
        state.lineup.forEach(id => {
            if (!id) return;
            const p = state.roster.find(x => x.id === id);
            if (p) p.con = Math.max(30, p.con - 15);
        });
        state.roster.forEach(p => {
            if (p.suspension > 0) p.suspension--;
            if (p.injuryMatches && p.injuryMatches > 0) {
                p.injuryMatches--;
                if (p.injuryMatches <= 0) p.con = 80; // Sale de lesión con 80%
            }
        });

        // Tarjetas de este partido, con las mismas reglas que en los partidos locales
        (data.yourCards || []).forEach(card => {
            const p = state.roster.find(x => x.id === card.playerId);
            if (!p) return;
            if (card.type === 'red') p.suspension = 2;
            else {
                p.yellowCards = (p.yellowCards || 0) + 1;
                if (p.yellowCards >= 5) { p.suspension = 1; p.yellowCards = 0; }
            }
        });

        saveState();
    });

    // ---- RIVAL DESCONECTADO ----
    pvpSocket.on('opponent_disconnected', (data) => {
        if (pvpMatchFinished) return;

        pvpMatchFinished = true;
        pvpStopPitchAnimation();
        showPvpPostMatch('PARTIDO CANCELADO', data.message);
    });
}

/* --- PVP Event Tabs --- */
window.pvpFmEvtTab = function (team) {
    document.getElementById('pvp-fm-evt-tab-home').className = 'fm-evt-tab' + (team === 'home' ? ' active' : '');
    document.getElementById('pvp-fm-evt-tab-away').className = 'fm-evt-tab' + (team === 'away' ? ' active' : '');
    const list = document.getElementById('pvp-fm-events-list');
    if (!list) return;
    const filtered = (window._pvpEvents || []).filter(e => team === 'home' ? e.side === 'home' : e.side === 'away');
    if (filtered.length === 0) {
        list.innerHTML = '<div class="text-slate-500 text-[12px] text-center mt-4 italic">Sin eventos aún</div>';
        return;
    }
    list.innerHTML = filtered.map(e => `
        <div class="fm-event-item">
            <span class="fm-event-icon">${e.icon}</span>
            <span class="fm-event-text">${e.text}</span>
            <span class="fm-event-min">${e.min}'</span>
        </div>
    `).join('');
};

/* --- PVP Dugout toggle --- */
window.togglePvpDugout = function () {
    const content = document.getElementById('pvp-fm-dugout-content');
    if (content) content.classList.toggle('expanded');
};

window.pvpHalftimeAction = function (action) {
    if (pvpSocket && pvpRoomId) {
        pvpSocket.emit('match_halftime_action', { roomId: pvpRoomId, action: action });
    }
    // Disable both talk buttons after choosing
    const btnM = document.getElementById('pvp-btn-talk-motivar');
    const btnB = document.getElementById('pvp-btn-talk-bronca');
    [btnM, btnB].forEach(btn => {
        if (!btn) return;
        btn.disabled = true;
        btn.classList.add('fm-dugout-btn-disabled');
        btn.onclick = null;
    });
    const dugNarr = document.getElementById('pvp-fm-dugout-narrative');
    if (dugNarr) dugNarr.innerHTML = '<div class="text-green-400 text-[12px]">Charla completada. Pulsa "JUGAR 2ª PARTE" para continuar.</div>';
}

window.pvpGoToTactics = function () {
    pvpEditingTactics = true;
    document.getElementById('pvp-match-modal').classList.add('hidden');
    document.getElementById('app-layout').classList.remove('hidden');
    setNowPlayingVisibility();
    switchTab('tactics');

    const topBtn = document.getElementById('top-continue-btn');
    topBtn.innerHTML = 'VOLVER AL PARTIDO ⏱';
    topBtn.className = "btn-continue shadow-lg bg-yellow-600";
    topBtn.onclick = function () {
        const problem = getLineupProblem();
        if (problem) return showAlert(problem);
        pvpReturnToMatch();
    };
}

// Vuelve de Tácticas al partido online (también si la 2ª parte empieza sola)
function pvpReturnToMatch() {
    if (!pvpEditingTactics) return;
    pvpEditingTactics = false;
    document.getElementById('app-layout').classList.add('hidden');
    document.getElementById('pvp-match-modal').classList.remove('hidden');
    setNowPlayingVisibility();
    const topBtn = document.getElementById('top-continue-btn');
    topBtn.innerHTML = 'CONTINUAR ⏭';
    topBtn.className = "btn-continue shadow-lg";
    topBtn.onclick = startMatch;
}

// Envía el once al servidor tras cada cambio, para no perderlo si se acaba el descanso
function pvpSendHalftimeLineup() {
    if (!pvpEditingTactics || !pvpSocket || !pvpRoomId || getLineupProblem()) return;
    pvpSocket.emit('match_halftime_lineup', { roomId: pvpRoomId, team: getPvpTeamPayload() });
}

window.pvpResumeMatch = function () {
    if (pvpSocket && pvpRoomId) {
        pvpSocket.emit('resume_match', { roomId: pvpRoomId });
    }
}

window.cancelMultiplayerSearch = function () {
    resetPvpSocket();
    document.getElementById('pvp-searching-overlay').classList.add('hidden');
    routeView();
}

window.exitPvpMatch = function () {
    pvpRoomId = null;
    pvpSide = null;
    pvpMatchFinished = false;
    resetPvpSocket();
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
    setNowPlayingVisibility();
    routeView();
}

/* =========================================================================
   UI GLOBAL, TABS Y BUZÓN
   ========================================================================= */
// Marca en la barra inferior la sección abierta. Lo que no está en la barra se marca como "Más".
function updateBottomNav(tabId) {
    const group = { dash: 'dash', tactics: 'tactics', squad: 'tactics', market: 'market' }[tabId] || 'more';
    document.querySelectorAll('[data-bottom-tab]').forEach(b => {
        if (b.dataset.bottomTab === group) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
    });
}

// En el móvil la música se pliega en un botón para no tapar el juego
window.toggleMusicBar = function () {
    document.getElementById('now-playing-bar').classList.toggle('is-open');
}

// Foto que no existe: se cambia por una silueta (los errores de carga no suben, por eso "true")
document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName !== 'IMG' || !img.classList.contains('rounded-full')) return;
    img.classList.add('no-photo');
    img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
}, true);

window.switchTab = function (tabId) {
    document.querySelectorAll('.fm-tab').forEach(t => { t.classList.remove('active'); t.style.display = 'none'; });
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    const targetTab = document.getElementById('tab-' + tabId);
    if (targetTab) { targetTab.classList.add('active'); targetTab.style.display = 'flex'; }

    const targetBtn = document.getElementById('nav-' + tabId);
    if (targetBtn) targetBtn.classList.add('active');
    updateBottomNav(tabId);

    const titles = { 'dash': 'Inicio', 'squad': 'Plantilla', 'tactics': 'Tácticas', 'train': 'Entrenamientos', 'talk': 'Vestuario', 'league': 'Clasificación', 'season': 'Resultados Temporada', 'market': 'Mercado de Fichajes', 'sobres': 'Sobres de Jugadores', 'bet': 'Apuestas', 'comp': 'Competición', 'tournaments': 'Torneos' };
    const pTitle = document.getElementById('page-title');
    if (pTitle) pTitle.textContent = titles[tabId] || 'Panel';

    // Guardar tab activo en localStorage
    localStorage.setItem('inafuma_active_tab', tabId);

    if (tabId === 'market') { setMarketMode('buy'); filterMarket(); }
    if (tabId === 'tactics') renderTactics();
    if (tabId === 'league') renderLeague();
    if (tabId === 'train') renderTrainStatus();
    if (tabId === 'talk') renderTalkStatus();
    if (tabId === 'season') renderSeasonTab();
    if (tabId === 'bet') renderBetTab();
    if (tabId === 'sobres') renderSobresTab();
    if (tabId === 'dash') updateUI();
    if (tabId === 'squad') renderSquad();
    if (tabId === 'comp') window.renderCompLeaderboard();
}

window.showRanksInfo = function () {
    document.getElementById('modal-comp-ranks-info').classList.remove('hidden');
}

window.closeRanksInfo = function () {
    document.getElementById('modal-comp-ranks-info').classList.add('hidden');
}

function addEmail(sender, subject, body) {
    const date = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    state.inbox.unshift({ id: Date.now(), sender, subject, body, date, read: false });
}

function renderInbox() {
    const list = document.getElementById('inbox-list');
    if (!list) return;
    list.innerHTML = '';

    if (state.inbox.length === 0) {
        list.innerHTML = '<div class="text-slate-500 text-sm text-center italic mt-4">Sin noticias.</div>';
        return;
    }

    const messagesHTML = state.inbox.map(mail => {
        const opacity = mail.read ? 'opacity-60' : 'opacity-100';
        const dot = mail.read ? '' : '<span class="w-2 h-2 rounded-full bg-blue-500 inline-block mr-2"></span>';
        return `
        <div class="bg-[var(--ui-bg)] p-3 rounded border border-[var(--ui-line)] cursor-pointer hover:border-slate-500 transition mb-2" data-mail-id="${mail.id}">
            <div class="flex justify-between items-baseline mb-1">
                <span class="text-[12px] font-bold text-blue-400">${mail.sender}</span>
                <span class="text-[12px] text-slate-500">${mail.date}</span>
            </div>
            <h4 class="text-xs font-bold text-white truncate">${dot}${mail.subject}</h4>
            <p class="text-[12px] text-slate-400 mt-1 line-clamp-2">${mail.body}</p>
        </div>`;
    });
    list.innerHTML = messagesHTML.join('');
}
const inboxList = document.getElementById('inbox-list');
if (inboxList) {
    inboxList.addEventListener('click', event => {
        const mail = event.target.closest('[data-mail-id]');
        if (mail && inboxList.contains(mail)) window.readMail(Number(mail.dataset.mailId));
    });
}
window.readMail = function (id) { const m = state.inbox.find(x => x.id === id); if (m) { m.read = true; saveState(); renderInbox(); } }

function getStartingXI() {
    if (!state || !state.lineup) return [];
    return state.lineup.map(id => state.roster.find(p => p.id === id)).filter(p => p && !p.suspension);
}
function getTeamOvr() {
    const xi = getStartingXI();
    if (xi.length === 0) return 0;
    const sum = xi.reduce((acc, p) => acc + getPlayerOVR(p), 0);
    return Math.round(sum / xi.length);
}

function getBadgeHTML(name, shape, c1, c2, extraClass = "w-8 h-10 text-[12px]", pattern, icon) {
    let n = name ? name.substring(0, 3).toUpperCase() : "FM";
    let sh = shape || "shape-shield";
    let col1 = c1 || "#1e293b";
    let col2 = c2 || "#0f172a";
    let pat = pattern || 'diagonal';
    let ic = icon || '';
    let bg = '';
    if (pat === 'vertical') bg = `linear-gradient(90deg, ${col1} 50%, ${col2} 50%)`;
    else if (pat === 'horizontal') bg = `linear-gradient(180deg, ${col1} 50%, ${col2} 50%)`;
    else if (pat === 'solid') bg = col1;
    else if (pat === 'gradient') bg = `linear-gradient(180deg, ${col1}, ${col2})`;
    else bg = `linear-gradient(135deg, ${col1} 50%, ${col2} 50%)`;
    let iconHtml = ic ? `<span class="badge-icon">${ic}</span>` : '';
    return `<div class="club-badge ${sh} ${extraClass}" style="background: ${bg};">${iconHtml}${escapeHTML(n)}</div>`;
}

function updateUI() {
    if (!state || !state.team) return;
    const formatM = (num) => num >= 1000000 ? (num / 1000000).toFixed(1) + 'M' : num.toLocaleString();

    document.getElementById('ui-rep').textContent = "★ " + state.stats.rep;
    document.getElementById('ui-coins').textContent = "€" + formatM(state.economy.coins);
    document.getElementById('ui-prem').textContent = state.economy.premium;
    document.getElementById('ui-jornada').textContent = state.stats.matchday || 1;
    document.getElementById('dash-jornada').textContent = state.stats.matchday || 1;

    document.getElementById('top-manager').textContent = state.team.manager;
    document.getElementById('sidebar-manager').textContent = state.team.manager;

    const teamNameEls = document.querySelectorAll('#top-teamname, #sidebar-teamname, #dash-greeting-team');
    teamNameEls.forEach(el => el.textContent = state.team.name);

    const badgeHTML = getBadgeHTML(state.team.name, state.team.shape, state.team.c1, state.team.c2, "w-full h-full text-xs shadow", state.team.pattern);
    document.getElementById('top-shield').innerHTML = badgeHTML;
    document.getElementById('sidebar-shield').innerHTML = badgeHTML;

    // Próximo Partido en UI
    let myNextFix = state.nextFixtures ? state.nextFixtures.find(f => f.isUserMatch) : null;
    if (myNextFix) {
        let isHome = myNextFix.home === state.team.name;
        let oppName = isHome ? myNextFix.away : myNextFix.home;
        let oppData = state.league.find(t => t.name === oppName) || { badge: AI_TEAMS[0] };

        document.getElementById('ui-next-opp').textContent = oppName;
        document.getElementById('dash-next-home').textContent = myNextFix.home;
        document.getElementById('dash-next-away').textContent = myNextFix.away;

        let homeBadge = isHome ? getBadgeHTML(state.team.name, state.team.shape, state.team.c1, state.team.c2, "w-full h-full border border-white/20", state.team.pattern) : getBadgeHTML(oppName, oppData.badge.shape, oppData.badge.c1, oppData.badge.c2, "w-full h-full border border-white/20");
        let awayBadge = isHome ? getBadgeHTML(oppName, oppData.badge.shape, oppData.badge.c1, oppData.badge.c2, "w-full h-full border border-white/20") : getBadgeHTML(state.team.name, state.team.shape, state.team.c1, state.team.c2, "w-full h-full border border-white/20", state.team.pattern);

        document.getElementById('dash-next-home-shield').innerHTML = homeBadge;
        document.getElementById('dash-next-away-shield').innerHTML = awayBadge;
    } else {
        document.getElementById('ui-next-opp').textContent = "Fin Temporada";
    }

    document.getElementById('dash-ovr-big').textContent = getTeamOvr();
    document.getElementById('dash-matches').textContent = state.stats.matches;
    document.getElementById('dash-wins').textContent = state.stats.wins;
    document.getElementById('dash-draws').textContent = state.stats.draws;
    document.getElementById('dash-losses').textContent = state.stats.losses;

    // Actualizar UI del Modo Competitivo
    if (state.competitive) {
        let rankNameEl = document.getElementById('comp-rank-name');
        let pointsTextEl = document.getElementById('comp-rank-points-text');
        let progressBarEl = document.getElementById('comp-rank-progress-bar');

        if (rankNameEl) {
            let rootRankStr = state.competitive.rank || 'Novato';
            let subRanks = ['I', 'II', 'III'];
            // subrank 1 -> I, 2 -> II, 3 -> III
            let subIndex = Math.max(1, Math.min(3, state.competitive.subrank || 1)) - 1;
            rankNameEl.textContent = `${rootRankStr} ${subRanks[subIndex]}`;
        }
        if (pointsTextEl && progressBarEl) {
            let pts = Math.max(0, Math.min(100, state.competitive.points || 0));
            pointsTextEl.textContent = `${pts} / 100 PTS`;
            progressBarEl.style.width = `${pts}%`;
        }

        // Historial de Partidos (Empty state o historial)
        let histContainer = document.getElementById('comp-match-history');
        if (histContainer) {
            if (!state.competitive.history || state.competitive.history.length === 0) {
                histContainer.innerHTML = `
                    <div>
                        <div class="text-3xl mb-2 opacity-50">⚽</div>
                        Aún no has jugado partidos clasificatorios
                    </div>
                `;
            } else {
                // En el futuro, renderizar historial aquí
                histContainer.innerHTML = '';
                state.competitive.history.slice(0, 5).forEach(match => {
                    let resultClass = match.result === 'win' ? 'text-green-500' : (match.result === 'loss' ? 'text-red-500' : 'text-gray-400');
                    histContainer.innerHTML += `
                        <div class="flex justify-between items-center w-full p-2 bg-[var(--ui-bg)] rounded border border-[var(--ui-line)]">
                            <span class="${resultClass} font-bold w-12 text-left">${match.result === 'win' ? 'V' : (match.result === 'loss' ? 'D' : 'E')}</span>
                            <span class="flex-1 text-white">${escapeHTML(match.opponentName || 'Rival')}</span>
                            <span class="text-yellow-400 font-mono w-16 text-right">${match.pointsChange > 0 ? '+' : ''}${match.pointsChange}</span>
                        </div>
                    `;
                });
            }
        }
    }

    renderInbox(); renderSquad();
    if (document.getElementById('tab-tactics').classList.contains('active')) renderTactics();
}

/* =========================================================================
   FIXTURES (CALENDARIO DE 38 JORNADAS) Y RESULTADOS
   ========================================================================= */
function generateFixtures(targetState = state) {
    if (targetState.stats.matchday > 38) return;
    let fixtures = [];

    // Buscamos equipo que el usuario haya jugado MENOS de 2 veces.
    const unplayed = targetState.league.filter(t => !t.isUser && targetState.playedTeams.filter(x => x === t.name).length < 2);
    let myOpponent = null;

    if (unplayed.length > 0) {
        myOpponent = unplayed[Math.floor(Math.random() * unplayed.length)];
        let isHome = Math.random() > 0.5;
        if (isHome) fixtures.push({ home: targetState.team.name, away: myOpponent.name, isUserMatch: true, homeOvr: getTeamOvr(), awayOvr: myOpponent.ovr });
        else fixtures.push({ home: myOpponent.name, away: targetState.team.name, isUserMatch: true, homeOvr: myOpponent.ovr, awayOvr: getTeamOvr() });
    }

    // Partidos IA contra IA
    let remainingAIs = targetState.league.filter(t => !t.isUser && (!myOpponent || t.name !== myOpponent.name));
    remainingAIs = remainingAIs.sort(() => Math.random() - 0.5);

    for (let i = 0; i < remainingAIs.length; i += 2) {
        if (remainingAIs[i + 1]) {
            fixtures.push({
                home: remainingAIs[i].name,
                away: remainingAIs[i + 1].name,
                isUserMatch: false,
                homeOvr: remainingAIs[i].ovr,
                awayOvr: remainingAIs[i + 1].ovr
            });
        }
    }
    targetState.nextFixtures = fixtures;
}

window.renderSeasonTab = function () {
    const selector = document.getElementById('season-matchday-select');
    const list = document.getElementById('season-results-list');
    if (!selector || !list) return;

    if (selector.options.length !== state.stats.matchday - 1) {
        selector.innerHTML = '';
        for (let i = 1; i < state.stats.matchday; i++) {
            selector.innerHTML += `<option value="${i}">Jornada ${i}</option>`;
        }
        if (selector.options.length > 0) selector.value = state.stats.matchday - 1;
    }

    const selectedDay = selector.value;
    list.innerHTML = '';

    if (!state.history || !state.history[selectedDay]) {
        list.innerHTML = '<div class="text-center text-slate-500 text-xs mt-10">Selecciona una jornada pasada.</div>';
        return;
    }

    state.history[selectedDay].forEach(res => {
        let hClass = res.hG > res.aG ? "text-green-400 font-bold" : "text-white";
        let aClass = res.aG > res.hG ? "text-green-400 font-bold" : "text-white";
        let isMyMatch = res.home === state.team.name || res.away === state.team.name;
        let borderClass = isMyMatch ? "border-blue-500 bg-[var(--ui-card)]" : "border-[var(--ui-line)] bg-[var(--ui-bg)]";

        list.innerHTML += `
        <div class="p-3 rounded border ${borderClass} flex justify-between items-center text-xs shadow-lg mb-2">
            <span class="w-2/5 text-right ${hClass} truncate px-2">${res.home}</span>
            <span class="w-1/5 text-center font-bold bg-black py-1 rounded mx-2">${res.hG} - ${res.aG}</span>
            <span class="w-2/5 text-left ${aClass} truncate px-2">${res.away}</span>
        </div>`;
    });
}

/* =========================================================================
   APUESTAS DEPORTIVAS
   ========================================================================= */
window.renderBetTab = function () {
    const selMatch = document.getElementById('bet-match-select');
    const listBets = document.getElementById('active-bets-list');
    if (!selMatch || !listBets) return;

    selMatch.innerHTML = '';
    if (state.nextFixtures) {
        state.nextFixtures.forEach((fix, index) => {
            if (fix.isUserMatch) return; // No se puede apostar en el partido propio
            selMatch.innerHTML += `<option value="${index}">${fix.home} vs ${fix.away}</option>`;
        });
    }

    listBets.innerHTML = '';

    // Show resolved bet history
    if (state.betHistory && state.betHistory.length > 0) {
        state.betHistory.slice(-10).reverse().forEach(bet => {
            let currText = bet.currency === 'coins' ? '€ Club' : 'Premium';
            let resultIcon = bet.result === 'exact' ? '✅ EXACTO' : bet.result === 'winner' ? '✅ GANADOR' : '❌ FALLO';
            let resultColor = bet.result === 'fail' ? 'red' : 'green';
            listBets.innerHTML += `
            <div class="bg-[var(--ui-bg)] border border-slate-600/50 p-3 rounded flex justify-between items-center opacity-80">
                <div>
                    <div class="text-[12px] text-${resultColor}-400 font-bold mb-1 uppercase">${resultIcon}</div>
                    <div class="text-xs text-white">${bet.home} vs ${bet.away}</div>
                    <div class="text-[12px] text-slate-400 mt-1">Pronóstico: <span class="text-white font-bold bg-slate-800 px-2 py-0.5 rounded">${bet.hG} - ${bet.aG}</span> | Real: <span class="text-white font-bold">${bet.realHG}-${bet.realAG}</span></div>
                </div>
                <div class="text-right">
                    <div class="text-lg font-mono font-bold text-${bet.result === 'fail' ? 'red' : 'green'}-400">${bet.result === 'fail' ? '-' : '+'}${bet.winnings || bet.amount}</div>
                    <div class="text-[12px] text-slate-500 uppercase">${currText}</div>
                </div>
            </div>`;
        });
    }

    // Show active bets
    if (!state.activeBets || state.activeBets.length === 0) {
        if (!state.betHistory || state.betHistory.length === 0) {
            listBets.innerHTML = '<div class="text-slate-500 text-xs italic text-center mt-4">No tienes apuestas activas para esta jornada.</div>';
        }
        return;
    }

    state.activeBets.forEach(bet => {
        let currText = bet.currency === 'coins' ? '€ Club' : 'Premium';
        listBets.innerHTML = `
        <div class="bg-[var(--ui-bg)] border border-yellow-500/50 p-3 rounded flex justify-between items-center">
            <div>
                <div class="text-[12px] text-yellow-400 font-bold mb-1 uppercase">⏳ Boleto en Curso</div>
                <div class="text-xs text-white">${bet.home} vs ${bet.away}</div>
                <div class="text-[12px] text-slate-400 mt-1">Pronóstico: <span class="text-white font-bold bg-slate-800 px-2 py-0.5 rounded">${bet.hG} - ${bet.aG}</span></div>
            </div>
            <div class="text-right">
                <div class="text-[12px] font-bold text-slate-300 uppercase">Inversión</div>
                <div class="text-lg font-mono font-bold text-${bet.currency === 'coins' ? 'green' : 'yellow'}-400">${bet.amount}</div>
                <div class="text-[12px] text-slate-500 uppercase">${currText}</div>
            </div>
        </div>` + listBets.innerHTML;
    });
}

window.placeBet = function () {
    const matchIdx = document.getElementById('bet-match-select').value;
    const hG = parseInt(document.getElementById('bet-hg').value);
    const aG = parseInt(document.getElementById('bet-ag').value);
    const amount = parseInt(document.getElementById('bet-amount').value);
    const currency = document.getElementById('bet-currency').value;

    const fixture = state.nextFixtures && state.nextFixtures[matchIdx];
    if (!fixture || fixture.isUserMatch) return showAlert("Elige un partido de otros equipos para apostar.");
    const validGoals = g => Number.isInteger(g) && g >= 0 && g <= 15;
    if (!validGoals(hG) || !validGoals(aG) || isNaN(amount) || amount < 10) return showAlert("Introduce datos válidos. Mínimo 10 de apuesta.");
    if (currency === 'coins' && state.economy.coins < amount) return showAlert("No hay fondos suficientes en el club.");
    if (currency === 'premium' && state.economy.premium < amount) return showAlert("No tienes suficientes Monedas Premium.");

    if (currency === 'coins') state.economy.coins -= amount;
    else state.economy.premium -= amount;

    state.activeBets.push({ home: fixture.home, away: fixture.away, hG: hG, aG: aG, amount: amount, currency: currency });

    saveState();
    renderBetTab();
    showAlert(`Boleto validado: ${amount} apostados al resultado ${hG}-${aG}.`);
}

/* =========================================================================
   LIGA Y TABLA DE CLASIFICACIÓN
   ========================================================================= */
function renderLeague() {
    const tbody = document.getElementById('league-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    const sorted = [...state.league].sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga));

    sorted.forEach((t, i) => {
        const isUserClass = t.isUser ? 'user-row' : '';
        const badgeObj = t.isUser ? state.team : (t.badge || AI_TEAMS[0]);
        const miniBadge = getBadgeHTML(t.name, badgeObj.shape, badgeObj.c1, badgeObj.c2, "w-6 h-8 text-[12px] mx-auto border border-white/10", badgeObj.pattern, badgeObj.icon);

        tbody.innerHTML += `
        <tr class="${isUserClass}">
            <td class="text-center font-bold">${i + 1}</td>
            <td class="text-center p-1">${miniBadge}</td>
            <td class="text-white">${t.name}</td>
            <td>${t.pld}</td>
            <td>${t.w}</td>
            <td>${t.d}</td>
            <td>${t.l}</td>
            <td>${t.gf}</td>
            <td>${t.ga}</td>
            <td>${t.gf - t.ga}</td>
            <td class="text-white font-bold text-sm bg-slate-800/50 text-center">${t.pts}</td>
        </tr>`;
    });
}

function updateTeamStats(team, gf, ga) {
    if (!team) return;
    team.pld++; team.gf += gf; team.ga += ga;
    if (gf > ga) { team.w++; team.pts += 3; }
    else if (gf === ga) { team.d++; team.pts += 1; }
    else { team.l++; }
}

/* =========================================================================
   ENTRENAMIENTO Y VESTUARIO
   ========================================================================= */
function renderTrainStatus() {
    const st = document.getElementById('train-status');
    if (st) st.textContent = state.flags.canTrain ? "PROGRAMACIÓN DISPONIBLE" : "SESIÓN COMPLETADA. JUEGA PARA AVANZAR.";
}

window.executeWeeklyTraining = function () {
    if (!state.flags.canTrain) return showAlert("Los jugadores están agotados. Juega la jornada de liga para avanzar de semana.");
    if (state.roster.length === 0) return showAlert("No tienes jugadores.");

    // La media sube lo mismo que suben los atributos
    const ovrBefore = new Map(state.roster.map(p => [p.id, calcPlayerOVR(p)]));
    const days = ['mon', 'tue', 'wed', 'thu', 'fri'];
    days.forEach(d => {
        let type = document.getElementById(`train-${d}`).value;
        state.roster.forEach(p => {
            if (type !== 'rest') {
                if (p.pos === 'POR') {
                    if (type === 'atk') { p.saq++; p.sal++; }
                    if (type === 'def') { p.par++; p.ref++; }
                    if (type === 'phy') { p.vel++; p.posi++; }
                } else {
                    if (type === 'atk' && (p.pos === 'DEL' || p.pos === 'MED')) { p.sho++; p.pas++; }
                    if (type === 'def' && (p.pos !== 'DEL')) { p.def++; p.phy++; }
                    if (type === 'phy') { p.pac++; p.phy++; }
                }
                p.con = Math.max(10, p.con - 6);
            } else {
                p.con = Math.min(100, p.con + 15);
            }
        });
    });
    state.roster.forEach(p => {
        clampAttributes(p);
        p.ovr = Math.min(MAX_ATTRIBUTE, p.ovr + Math.max(0, calcPlayerOVR(p) - ovrBefore.get(p.id)));
    });

    state.flags.canTrain = false; saveState(); renderTrainStatus(); updateUI();
    showAlert("Programa completado. Atributos y Condición Física actualizados.");
}

function renderTalkStatus() {
    const st = document.getElementById('talk-status');
    if (st) st.textContent = state.flags.canTalk ? "DISPONIBLE" : "COMPLETADO";
}

window.executeTalk = function (tone) {
    if (!state.flags.canTalk) return showAlert("Ya has dado la charla pre-partido.");
    let xi = getStartingXI();
    let bench = state.roster.filter(p => !state.lineup.includes(p.id));

    if (tone === 'calm') {
        state.roster.forEach(p => p.morale = Math.min(100, p.morale + 5));
        showAlert("Toda la plantilla sube +5 de Moral.");
    } else if (tone === 'aggressive') {
        if (Math.random() < 0.7) {
            state.roster.forEach(p => p.morale = Math.min(100, p.morale + 20));
            showAlert("¡La bronca ha funcionado! (+20 Moral).");
        } else {
            state.roster.forEach(p => p.morale = Math.max(0, p.morale - 15));
            showAlert("Te has pasado. El equipo está presionado (-15 Moral).");
        }
    } else if (tone === 'passionate') {
        state.roster.forEach(p => { if (Math.random() < 0.5) p.morale = Math.min(100, p.morale + 15); });
        showAlert("El discurso ha calado en parte de la plantilla (+15 Moral).");
    } else if (tone === 'assertive') {
        xi.forEach(p => p.morale = Math.min(100, p.morale + 10));
        bench.forEach(p => p.morale = Math.max(0, p.morale - 5));
        showAlert("Titulares suben (+10 Moral), suplentes bajan (-5 Moral).");
    }

    state.flags.canTalk = false; saveState(); renderTalkStatus();
}

/* =========================================================================
   PLANTILLA Y TÁCTICAS (ARRASTRAR Y SOLTAR)
   ========================================================================= */
function getAttrClass(val) {
    if (val >= 85) return 'bg-[#10b981] text-white';
    if (val >= 70) return 'bg-[#eab308] text-black';
    if (val >= 50) return 'bg-[#f97316] text-white';
    return 'bg-[#ef4444] text-white';
}

window.executeTraining = function () {
    if (state.flags.quickTrainDone) return showAlert("Ya has hecho el entrenamiento rápido de esta jornada. Juega el próximo partido para repetirlo.");
    state.flags.quickTrainDone = true;
    let injuredCount = 0;
    let recoveredCount = 0;

    state.roster.forEach(p => {
        if (p.injuryMatches && p.injuryMatches > 0) return; // Injured players can't train

        if (p.con < 85) {
            p.con = Math.min(100, p.con + 15);
            recoveredCount++;
        } else {
            // Risk of overtraining
            if (Math.random() < 0.3) {
                p.con = 30;
                p.injuryMatches = Math.floor(Math.random() * 3) + 1; // 1 to 3 matches
                injuredCount++;
            } else {
                p.con = 100;
            }
        }
    });

    saveState();
    renderSquad();
    renderTactics();

    if (injuredCount > 0) {
        showConfirm(`Entrenamiento finalizado. ¡CUIDADO! ${injuredCount} jugador(es) se han lesionado por sobrecarga física. Revisa la Enfermería.`, () => { });
    } else {
        showAlert("Entrenamiento completado. La plantilla ha recuperado condición física.");
    }
};

window.showInjuries = function () {
    const listEl = document.getElementById('injuries-list');
    const modal = document.getElementById('modal-injuries');
    if (!listEl || !modal) return;

    listEl.innerHTML = '';
    const injured = state.roster.filter(p => p.injuryMatches && p.injuryMatches > 0);

    if (injured.length === 0) {
        listEl.innerHTML = '<div class="text-center text-slate-400 py-6 text-sm">No hay jugadores en la enfermería. ¡Plantilla sana! 🍏</div>';
    } else {
        listEl.innerHTML = injured.map(p => `
            <div class="flex justify-between items-center bg-[var(--ui-card)] p-3 rounded border border-red-900/50">
                <div class="flex items-center gap-3">
                    <img loading="lazy" decoding="async" src="${p.img}" class="w-8 h-8 rounded-full border border-red-500">
                    <div>
                        <p class="text-white font-bold text-sm">${p.name}</p>
                        <p class="text-xs text-slate-400">OVR: ${p.ovr} &bull; POS: ${p.pos}</p>
                    </div>
                </div>
                <div class="text-right">
                    <p class="text-red-500 font-bold text-lg leading-none mb-1">🤕 ${p.injuryMatches}</p>
                    <p class="text-[12px] text-slate-400 uppercase tracking-widest leading-none">Partidos de Baja</p>
                </div>
            </div>`).join('');
    }

    modal.classList.remove('hidden');
};

function renderSquad() {
    const tbody = document.getElementById('squad-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const posOrder = { 'POR': 1, 'DEF': 2, 'MED': 3, 'DEL': 4 };
    const sorted = [...state.roster].sort((a, b) => posOrder[a.pos] - posOrder[b.pos] || b.ovr - a.ovr);
    const pageCount = Math.max(1, Math.ceil(sorted.length / SQUAD_PAGE_SIZE));
    squadPage = Math.min(squadPage, pageCount - 1);
    const visiblePlayers = sorted.slice(squadPage * SQUAD_PAGE_SIZE, (squadPage + 1) * SQUAD_PAGE_SIZE);

    const htmlRows = visiblePlayers.map(p => {
        let pClass = `pos-${p.pos.toLowerCase()}`;
        let conIcon = p.con >= 85 ? '🟢' : p.con >= 60 ? '🟡' : '🔴';
        let moralColor = p.morale >= 80 ? '#10b981' : p.morale >= 40 ? '#f59e0b' : '#ef4444';

        const con = Math.round(p.con);
        let conDisplay = `${conIcon} ${con}%`;
        let nameDisplay = escapeHTML(p.name);
        if (p.injuryMatches && p.injuryMatches > 0) {
            conDisplay = `<span class="text-red-500 text-xs">🤕 ${p.injuryMatches}P</span>`;
            nameDisplay = `<span class="text-red-400">${nameDisplay}</span>`;
        }

        return `
        <tr>
            <td class="text-center" title="${p.pos === 'POR' ? 'Portero' : p.pos === 'DEF' ? 'Defensa' : p.pos === 'MED' ? 'Mediocampista' : 'Delantero'}"><span class="pos-badge ${pClass}">${p.pos}</span></td>
            <td class="font-bold text-white" title="${escapeHTML(p.name)}"><div class="flex items-center gap-2"><img loading="lazy" decoding="async" src="${p.img}" class="hidden sm:block w-6 h-6 rounded-full border border-slate-600">${nameDisplay}</div></td>
            <td class="font-bold text-[12px] text-center" title="Condición Física: ${con}%">${conDisplay}</td>
            <td title="Moral: ${p.morale}%">
                <div class="w-full h-1.5 bg-slate-700 rounded overflow-hidden"><div class="h-full" style="width:${p.morale}%; background:${moralColor};"></div></div>
            </td>
            <td class="font-bold text-white text-sm bg-slate-800/50 text-center" title="Overall: ${p.ovr}">${p.ovr}</td>
            <td class="text-center" title="${p.pos === 'POR' ? 'Salida' : 'Velocidad'}: ${p.pos === 'POR' ? p.sal : p.pac}">${p.pos === 'POR' ? p.sal : p.pac}</td>
            <td class="text-center" title="${p.pos === 'POR' ? 'Paradas' : 'Tiro'}: ${p.pos === 'POR' ? p.par : p.sho}">${p.pos === 'POR' ? p.par : p.sho}</td>
            <td class="text-center" title="${p.pos === 'POR' ? 'Saque' : 'Pase'}: ${p.pos === 'POR' ? p.saq : p.pas}">${p.pos === 'POR' ? p.saq : p.pas}</td>
            <td class="text-center" title="${p.pos === 'POR' ? 'Reflejos' : 'Defensa'}: ${p.pos === 'POR' ? p.ref : p.def}">${p.pos === 'POR' ? p.ref : p.def}</td>
            <td class="text-center" title="${p.pos === 'POR' ? 'Posicionamiento' : 'Físico'}: ${p.pos === 'POR' ? p.posi : p.phy}">${p.pos === 'POR' ? p.posi : p.phy}</td>
            <td class="text-center" title="${p.pos === 'POR' ? 'Velocidad' : 'Regate'}: ${p.pos === 'POR' ? p.vel : (p.reg || Math.round((p.pac + p.pas) / 2))}">${p.pos === 'POR' ? p.vel : (p.reg || Math.round((p.pac + p.pas) / 2))}</td>
        </tr>`;
    });
    tbody.innerHTML = htmlRows.join('');
    const squadStatus = document.getElementById('squad-page-status');
    const squadPrevious = document.getElementById('squad-page-previous');
    const squadNext = document.getElementById('squad-page-next');
    if (squadStatus) {
        const start = sorted.length ? squadPage * SQUAD_PAGE_SIZE + 1 : 0;
        squadStatus.textContent = `Mostrando ${start}-${Math.min((squadPage + 1) * SQUAD_PAGE_SIZE, sorted.length)} de ${sorted.length}`;
    }
    if (squadPrevious) squadPrevious.disabled = squadPage <= 0;
    if (squadNext) squadNext.disabled = squadPage >= pageCount - 1;
    const ovrTag = document.getElementById('squad-ovr');
    if (ovrTag) ovrTag.textContent = getTeamOvr();
}

const SQUAD_PAGE_SIZE = 30;
let squadPage = 0;
const squadPager = document.getElementById('squad-pagination');
if (squadPager) {
    squadPager.addEventListener('click', event => {
        const button = event.target.closest('[data-squad-page]');
        if (!button || button.disabled) return;
        squadPage += button.dataset.squadPage === 'next' ? 1 : -1;
        renderSquad();
    });
}

let dragSrc = { id: null, slot: null };
// Apunta en el partido los cambios hechos en el descanso
function recordUserSubstitution(outId, inId) {
    if (!localMatchActive) return;
    const nameOf = id => state.roster.find(p => p.id === id)?.name;
    const outName = nameOf(outId), inName = nameOf(inId);
    if (!outName || !inName) return;
    recordLocalMatchEvent('🔄', escapeHTML(`Entra ${inName}, sale ${outName}`), matchState.isHome ? 'home' : 'away');
}

window.dragStart = function (e, pId, slotIndex) {
    dragSrc = { id: pId, slot: slotIndex };

    // Crear ghost personalizado: solo la bola con la imagen del jugador
    const player = state.roster.find(p => p.id === pId);
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    if (player) {
        ghost.style.backgroundImage = `url(${player.img})`;
    }
    document.body.appendChild(ghost);
    e.dataTransfer.setDragImage(ghost, 22, 22);
    // Limpiar ghost después de que el navegador lo capture
    setTimeout(() => { if (ghost.parentNode) ghost.parentNode.removeChild(ghost); }, 100);

    setTimeout(() => e.target.classList.add('opacity-50'), 0);
};
window.dragEnd = function (e) { e.target.classList.remove('opacity-50'); };
window.allowDrop = function (e) { e.preventDefault(); };

// Un expulsado no se puede cambiar: el equipo sigue con uno menos hasta el final
function isSentOff(id) {
    return localMatchActive && matchState.sanctioned?.has(id) && state.roster.some(p => p.id === id && p.suspension > 0);
}
const SENT_OFF_TEXT = 'Ese jugador está expulsado: no se puede cambiar por otro.';

window.dropOnPitch = function (e, targetSlotIndex) {
    e.preventDefault(); if (!dragSrc.id) return;

    const dragPlayer = state.roster.find(p => p.id === dragSrc.id);
    if (dragPlayer && dragPlayer.injuryMatches > 0) {
        showAlert("No puedes alinear a un jugador lesionado.");
        return;
    }

    // Prevención de clonado en UI si se arrastra muy rápido:
    let originSlot = dragSrc.slot;
    if (originSlot === null) {
        const existingIdx = state.lineup.findIndex(id => id === dragSrc.id);
        if (existingIdx !== -1) originSlot = existingIdx;
    }

    if (originSlot === targetSlotIndex) return; // Mismo slot, nada que hacer

    const targetPlayerId = state.lineup[targetSlotIndex];
    if (originSlot === null && isSentOff(targetPlayerId)) return showAlert(SENT_OFF_TEXT);
    if (originSlot !== null) {
        state.lineup[originSlot] = targetPlayerId;
        state.lineup[targetSlotIndex] = dragSrc.id;
    } else {
        if (targetPlayerId !== null) recordUserSubstitution(targetPlayerId, dragSrc.id);
        state.lineup[targetSlotIndex] = dragSrc.id;
    }
    saveState(); renderTactics();
};

window.dropOnBench = function (e) {
    e.preventDefault();
    if (isSentOff(dragSrc.id)) return showAlert(SENT_OFF_TEXT);
    if (dragSrc.slot !== null) { state.lineup[dragSrc.slot] = null; saveState(); renderTactics(); }
};

window.changeFormation = function () { state.formation = document.getElementById('tactics-formation').value; saveState(); renderTactics(); }

window.autoFillLineup = function () {
    const posMap = {
        '4-4-2': ['POR', 'DEF', 'DEF', 'DEF', 'DEF', 'MED', 'MED', 'MED', 'MED', 'DEL', 'DEL'],
        '4-3-3': ['POR', 'DEF', 'DEF', 'DEF', 'DEF', 'MED', 'MED', 'MED', 'DEL', 'DEL', 'DEL'],
        '5-3-2': ['POR', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'MED', 'MED', 'MED', 'DEL', 'DEL'],
        '3-4-3': ['POR', 'DEF', 'DEF', 'DEF', 'MED', 'MED', 'MED', 'MED', 'DEL', 'DEL', 'DEL'],
        '4-2-3-1': ['POR', 'DEF', 'DEF', 'DEF', 'DEF', 'MED', 'MED', 'MED', 'MED', 'MED', 'DEL'],
        '5-4-1': ['POR', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'MED', 'MED', 'MED', 'MED', 'DEL']
    };
    const targetLayout = posMap[state.formation];
    let newLineup = state.lineup.map(id => isSentOff(id) ? id : null);
    let availableRoster = [...state.roster].filter(p => !(p.injuryMatches > 0) && !p.suspension).sort((a, b) => b.ovr - a.ovr);

    for (let i = 0; i < 11; i++) {
        if (newLineup[i] !== null) continue;
        let neededPos = targetLayout[i];
        let bestPlayerIndex = availableRoster.findIndex(p => p.pos === neededPos);
        if (bestPlayerIndex !== -1) {
            newLineup[i] = availableRoster[bestPlayerIndex].id;
            availableRoster.splice(bestPlayerIndex, 1);
        }
    }
    for (let i = 0; i < 11; i++) {
        if (newLineup[i] === null && availableRoster.length > 0) {
            newLineup[i] = availableRoster[0].id;
            availableRoster.splice(0, 1);
        }
    }
    state.lineup = newLineup; saveState(); renderTactics();
};

const BENCH_PAGE_SIZE = 30;
let benchPage = 0;
const benchPager = document.getElementById('bench-pagination');
if (benchPager) {
    benchPager.addEventListener('click', event => {
        const button = event.target.closest('[data-bench-page]');
        if (!button || button.disabled) return;
        benchPage += button.dataset.benchPage === 'next' ? 1 : -1;
        renderTactics();
    });
}

function renderTactics() {
    pvpSendHalftimeLineup();
    const formSelect = document.getElementById('tactics-formation');
    if (formSelect) formSelect.value = state.formation;
    const pitch = document.getElementById('pitch-players');
    const benchContainer = document.getElementById('bench-list');
    if (!pitch || !benchContainer) return;
    pitch.innerHTML = ''; benchContainer.innerHTML = '';
    const pitchHTML = [];

    const layouts = {
        '4-4-2': [{ x: 50, y: 92 }, { x: 20, y: 65 }, { x: 40, y: 70 }, { x: 60, y: 70 }, { x: 80, y: 65 }, { x: 20, y: 35 }, { x: 40, y: 40 }, { x: 60, y: 40 }, { x: 80, y: 35 }, { x: 40, y: 15 }, { x: 60, y: 15 }],
        '4-3-3': [{ x: 50, y: 92 }, { x: 20, y: 70 }, { x: 40, y: 75 }, { x: 60, y: 75 }, { x: 80, y: 70 }, { x: 30, y: 45 }, { x: 50, y: 40 }, { x: 70, y: 45 }, { x: 20, y: 20 }, { x: 50, y: 15 }, { x: 80, y: 20 }],
        '5-3-2': [{ x: 50, y: 92 }, { x: 10, y: 65 }, { x: 30, y: 72 }, { x: 50, y: 75 }, { x: 70, y: 72 }, { x: 90, y: 65 }, { x: 30, y: 40 }, { x: 50, y: 45 }, { x: 70, y: 40 }, { x: 40, y: 15 }, { x: 60, y: 15 }],
        '3-4-3': [{ x: 50, y: 92 }, { x: 25, y: 70 }, { x: 50, y: 75 }, { x: 75, y: 70 }, { x: 15, y: 45 }, { x: 38, y: 40 }, { x: 62, y: 40 }, { x: 85, y: 45 }, { x: 25, y: 20 }, { x: 50, y: 15 }, { x: 75, y: 20 }],
        '4-2-3-1': [{ x: 50, y: 92 }, { x: 20, y: 70 }, { x: 40, y: 75 }, { x: 60, y: 75 }, { x: 80, y: 70 }, { x: 35, y: 50 }, { x: 65, y: 50 }, { x: 20, y: 30 }, { x: 50, y: 25 }, { x: 80, y: 30 }, { x: 50, y: 10 }],
        '5-4-1': [{ x: 50, y: 92 }, { x: 10, y: 70 }, { x: 30, y: 72 }, { x: 50, y: 75 }, { x: 70, y: 72 }, { x: 90, y: 70 }, { x: 20, y: 45 }, { x: 40, y: 50 }, { x: 60, y: 50 }, { x: 80, y: 45 }, { x: 50, y: 20 }]
    };

    layouts[state.formation].forEach((pos, index) => {
        const player = state.roster.find(p => p.id === state.lineup[index]);
        let innerHTML = '';
        if (player) {
            let conColor = player.con >= 85 ? '#10b981' : player.con >= 60 ? '#eab308' : '#ef4444';
            let injuryBadge = '';
            if (player.injuryMatches && player.injuryMatches > 0) {
                conColor = '#ef4444';
                injuryBadge = `<div class="absolute -top-1 -right-1 bg-red-600 rounded-full text-[12px] w-4 h-4 flex items-center justify-center">🤕</div>`;
            }
            innerHTML = `
                <div class="pitch-ovr-tag">${player.ovr}</div>
                <div class="pitch-shirt relative" style="background-image:url(${player.img}), var(--ui-no-photo); border-color: ${conColor}" draggable="true" ondragstart="dragStart(event, ${player.id}, ${index})" ondragend="dragEnd(event)">${injuryBadge}</div>
                <div class="pitch-name">${player.name.split(' ').pop()}</div>
            `;
        } else {
            innerHTML = `<div class="pitch-shirt border-dashed bg-black/50 text-slate-400">+</div>`;
        }
        pitchHTML.push(`<div class="pitch-player" data-slot="${index}" style="left:${pos.x}%; top:${pos.y}%;" ondragover="allowDrop(event)" ondrop="dropOnPitch(event, ${index})">${innerHTML}</div>`);
    });
    pitch.innerHTML = pitchHTML.join('');

    const benchPlayers = state.roster.filter(p => !state.lineup.includes(p.id));
    const benchPageCount = Math.max(1, Math.ceil(benchPlayers.length / BENCH_PAGE_SIZE));
    benchPage = Math.min(benchPage, benchPageCount - 1);
    const visibleBenchPlayers = benchPlayers.slice(benchPage * BENCH_PAGE_SIZE, (benchPage + 1) * BENCH_PAGE_SIZE);
    const benchHTML = visibleBenchPlayers.map(p => {
        let pClass = `pos-${p.pos.toLowerCase()}`;
        let nameDisplay = p.name;
        let conDisplay = `Con: ${p.con}%`;
        if (p.injuryMatches && p.injuryMatches > 0) {
            nameDisplay = `<span class="text-red-400">${p.name} 🤕</span>`;
            conDisplay = `<span class="text-red-500">${p.injuryMatches}P</span>`;
        }
        return `
        <div class="bench-player" data-pid="${p.id}" draggable="true" ondragstart="dragStart(event, ${p.id}, null)" ondragend="dragEnd(event)">
            <div class="flex items-center gap-2">
                <img loading="lazy" decoding="async" src="${p.img}" class="w-6 h-6 rounded-full object-cover border border-[var(--ui-line)]">
                <span class="pos-badge ${pClass} text-[12px] w-auto px-1">${p.pos}</span>
                <span class="text-white text-[12px] font-bold truncate max-w-[80px] block">${nameDisplay}</span>
            </div>
            <div class="flex items-center gap-2">
                <span class="text-[12px] text-slate-400">${conDisplay}</span>
                <span class="text-yellow-400 font-bold bg-[var(--ui-bg)] px-1.5 py-0.5 rounded text-[12px] border border-[var(--ui-line)]">${p.ovr}</span>
            </div>
        </div>`;
    });
    benchContainer.innerHTML = benchHTML.join('');
    const benchStatus = document.getElementById('bench-page-status');
    const benchPrevious = document.getElementById('bench-page-previous');
    const benchNext = document.getElementById('bench-page-next');
    if (benchStatus) {
        const start = benchPlayers.length ? benchPage * BENCH_PAGE_SIZE + 1 : 0;
        benchStatus.textContent = `Banquillo ${start}-${Math.min((benchPage + 1) * BENCH_PAGE_SIZE, benchPlayers.length)} de ${benchPlayers.length}`;
    }
    if (benchPrevious) benchPrevious.disabled = benchPage <= 0;
    if (benchNext) benchNext.disabled = benchPage >= benchPageCount - 1;

    // Init touch drag for mobile
    initTouchDrag();
}

/* Touch drag support for mobile tactics */
const BENCH_LONG_PRESS_MS = 220; // En el banquillo hay que mantener pulsado; deslizar mueve la lista
const TOUCH_SCROLL_TOLERANCE = 8;
let touchDragData = { id: null, slot: null, ghost: null };
let pendingBenchDrag = null; // { timer, x, y }
const touchDragBindings = new WeakSet();

function initTouchDrag() {
    const pitch = document.getElementById('pitch-players');
    const bench = document.getElementById('bench-list');
    if (!pitch || !bench) return;

    [pitch, bench].forEach(container => {
        if (touchDragBindings.has(container)) return;
        container.addEventListener('touchstart', handleTouchStart, { passive: false });
        container.addEventListener('touchmove', handleTouchMove, { passive: false });
        container.addEventListener('touchend', handleTouchEnd, { passive: false });
        container.addEventListener('touchcancel', cancelTouchDrag);
        // Evitar el menú y el arrastre propios del navegador mientras se usa el táctil
        container.addEventListener('contextmenu', e => { if (touchDragData.ghost || pendingBenchDrag) e.preventDefault(); });
        container.addEventListener('dragstart', e => {
            if (touchDragData.ghost || pendingBenchDrag) { e.preventDefault(); e.stopPropagation(); }
        }, true);
        touchDragBindings.add(container);
    });
}

function clearPendingBenchDrag() {
    if (pendingBenchDrag) clearTimeout(pendingBenchDrag.timer);
    pendingBenchDrag = null;
}

function cancelTouchDrag() {
    clearPendingBenchDrag();
    if (touchDragData.ghost) touchDragData.ghost.remove();
    touchDragData = { id: null, slot: null, ghost: null };
    document.querySelectorAll('.opacity-50').forEach(el => el.classList.remove('opacity-50'));
}

function handleTouchStart(e) {
    cancelTouchDrag();
    if (e.touches.length !== 1) return;
    const el = e.target.closest('.pitch-shirt[draggable="true"], .bench-player');
    if (!el || !e.currentTarget.contains(el)) return;
    const { clientX: x, clientY: y } = e.touches[0];
    const pitchPlayer = el.closest('.pitch-player');

    if (pitchPlayer) {
        const slotIndex = parseInt(pitchPlayer.dataset.slot);
        const playerId = state.lineup[slotIndex];
        if (!playerId) return;
        e.preventDefault();
        beginTouchDrag(el, playerId, slotIndex, x, y);
    } else {
        const pid = parseInt(el.dataset.pid);
        const timer = setTimeout(() => {
            pendingBenchDrag = null;
            beginTouchDrag(el, pid, null, x, y);
        }, BENCH_LONG_PRESS_MS);
        pendingBenchDrag = { timer, x, y };
    }
}

function beginTouchDrag(el, playerId, slotIndex, x, y) {
    touchDragData = { id: playerId, slot: slotIndex, ghost: null };
    const player = state.roster.find(p => p.id === touchDragData.id);
    const ghost = document.createElement('div');
    ghost.id = 'touch-drag-ghost';
    ghost.style.cssText = 'position:fixed;z-index:9999;width:44px;height:44px;border-radius:50%;border:2px solid #facc15;background-size:cover;background-position:center;pointer-events:none;opacity:0.9;box-shadow:0 0 15px rgba(250,204,21,0.5);';
    if (player) ghost.style.backgroundImage = `url(${player.img})`;
    document.body.appendChild(ghost);
    touchDragData.ghost = ghost;

    ghost.style.left = (x - 22) + 'px';
    ghost.style.top = (y - 22) + 'px';
    el.classList.add('opacity-50');
}

function handleTouchMove(e) {
    const touch = e.touches[0];
    if (pendingBenchDrag && Math.hypot(touch.clientX - pendingBenchDrag.x, touch.clientY - pendingBenchDrag.y) > TOUCH_SCROLL_TOLERANCE) {
        clearPendingBenchDrag(); // Está deslizando la lista, no arrastrando
    }
    if (!touchDragData.ghost) return;
    e.preventDefault();
    touchDragData.ghost.style.left = (touch.clientX - 22) + 'px';
    touchDragData.ghost.style.top = (touch.clientY - 22) + 'px';
}

function handleTouchEnd(e) {
    clearPendingBenchDrag();
    if (!touchDragData.id) return;
    e.preventDefault();

    if (touchDragData.ghost) { touchDragData.ghost.remove(); touchDragData.ghost = null; }
    document.querySelectorAll('.opacity-50').forEach(el => el.classList.remove('opacity-50'));

    const touch = e.changedTouches[0];
    const dropTarget = document.elementFromPoint(touch.clientX, touch.clientY);
    if (!dropTarget) { touchDragData = { id: null, slot: null, ghost: null }; return; }

    const pitchSlot = dropTarget.closest('.pitch-player');
    if (pitchSlot) {
        const targetSlot = parseInt(pitchSlot.dataset.slot);
        
        // Prevención de clonado en UI si se arrastra muy rápido:
        let originSlot = touchDragData.slot;
        if (originSlot === null) {
            const existingIdx = state.lineup.findIndex(id => id === touchDragData.id);
            if (existingIdx !== -1) originSlot = existingIdx;
        }

        if (originSlot === targetSlot) {
            touchDragData = { id: null, slot: null, ghost: null };
            return;
        }

        const targetPlayerId = state.lineup[targetSlot];
        if (originSlot === null && isSentOff(targetPlayerId)) {
            showAlert(SENT_OFF_TEXT);
        } else if (originSlot !== null) {
            state.lineup[originSlot] = targetPlayerId;
            state.lineup[targetSlot] = touchDragData.id;
        } else {
            if (targetPlayerId !== null) recordUserSubstitution(targetPlayerId, touchDragData.id);
            state.lineup[targetSlot] = touchDragData.id;
        }
        saveState(); renderTactics();
    } else if (dropTarget.closest('#bench-list') || dropTarget.closest('#tactics-bench')) {
        let originSlot = touchDragData.slot;
        if (originSlot === null) {
            const existingIdx = state.lineup.findIndex(id => id === touchDragData.id);
            if (existingIdx !== -1) originSlot = existingIdx;
        }
        if (isSentOff(touchDragData.id)) {
            showAlert(SENT_OFF_TEXT);
        } else if (originSlot !== null) {
            state.lineup[originSlot] = null;
            saveState(); renderTactics();
        }
    }

    touchDragData = { id: null, slot: null, ghost: null };
}

/* =========================================================================
   MERCADO Y BUSCADOR CENTRADO SIN LUPA
   ========================================================================= */
let marketMode = 'buy';
let currentMarketFilter = 'ALL';
const MARKET_PAGE_SIZE = 30;
const MARKET_SEARCH_DEBOUNCE_MS = 225;
let marketPage = 0;

window.setMarketMode = function (mode) {
    marketMode = mode;
    marketPage = 0;
    document.getElementById('mode-buy').className = mode === 'buy' ? "text-white font-bold border-b-2 border-red-500 pb-1 uppercase tracking-widest text-xs" : "text-slate-500 hover:text-white font-bold pb-1 cursor-pointer uppercase tracking-widest text-xs transition";
    document.getElementById('mode-sell').className = mode === 'sell' ? "text-white font-bold border-b-2 border-red-500 pb-1 uppercase tracking-widest text-xs" : "text-slate-500 hover:text-white font-bold pb-1 cursor-pointer uppercase tracking-widest text-xs transition";
    document.getElementById('market-th-rep').style.display = mode === 'buy' ? "table-cell" : "none";
    document.getElementById('market-th-prem').style.display = mode === 'buy' ? "table-cell" : "none";

    // Change "Precio" header text to fit the context
    const thPrecio = document.getElementById('market-th-price');
    if (thPrecio) thPrecio.textContent = mode === 'buy' ? "Precio" : "Valor Venta";

    // Adjust column widths for each mode so separators stay aligned
    const table = document.getElementById('market-table');
    if (table) {
        const ths = table.querySelectorAll('thead th');
        if (mode === 'buy') {
            // 7 columns: Jugador 30%, Pos 8%, OVR 8%, Rep 10%, Precio 14%, Premium 12%, Gestion 18%
            if (ths[0]) ths[0].style.width = '30%';
            if (ths[1]) ths[1].style.width = '8%';
            if (ths[2]) ths[2].style.width = '8%';
            if (ths[3]) ths[3].style.width = '10%';
            if (ths[4]) ths[4].style.width = '14%';
            if (ths[5]) ths[5].style.width = '12%';
            if (ths[6]) ths[6].style.width = '18%';
        } else {
            // 5 visible columns: Jugador 35%, Pos 10%, OVR 10%, Valor Venta 20%, Gestion 25%
            if (ths[0]) ths[0].style.width = '35%';
            if (ths[1]) ths[1].style.width = '10%';
            if (ths[2]) ths[2].style.width = '10%';
            if (ths[4]) ths[4].style.width = '20%';
            if (ths[6]) ths[6].style.width = '25%';
        }
    }

    // Clear search when switching modes
    const searchInput = document.getElementById('market-search');
    if (searchInput) searchInput.value = '';

    filterMarket();
};

window.filterMarket = function (pos) {
    if (pos && currentMarketFilter !== pos) marketPage = 0;
    if (pos) currentMarketFilter = pos;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById(`filter-${currentMarketFilter}`);
    if (btn) btn.classList.add('active');

    const formatM = (num) => (num / 1000000).toFixed(1) + 'M';
    document.getElementById('market-funds').textContent = `€${formatM(state.economy.coins)}`;
    document.getElementById('market-prem').textContent = `◈${state.economy.premium.toLocaleString()}`;

    const searchInput = document.getElementById('market-search');
    const searchTerm = searchInput ? normalizeSearch(searchInput.value) : '';
    const tbody = document.getElementById('market-tbody');
    if (!tbody) return;

    const rosterIds = marketMode === 'buy' ? new Set(state.roster.map(player => player.id)) : null;
    let items = marketMode === 'buy'
        ? PLAYERS_DB.filter(player => !rosterIds.has(player.id))
        : state.roster;
    if (currentMarketFilter !== 'ALL') items = items.filter(p => p.pos === currentMarketFilter);
    if (searchTerm) items = items.filter(p => (PLAYER_SEARCH_INDEX.get(p.id) || normalizeSearch(p.name)).includes(searchTerm));

    const colSpan = marketMode === 'buy' ? 7 : 5;
    if (items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${colSpan}" class="text-center text-slate-500 py-6 text-xs">Sin resultados de búsqueda.</td></tr>`;
        renderMarketPager(0, 0);
        return;
    }

    const pageCount = Math.max(1, Math.ceil(items.length / MARKET_PAGE_SIZE));
    marketPage = Math.min(marketPage, pageCount - 1);
    const pageStart = marketPage * MARKET_PAGE_SIZE;
    const visibleItems = items.slice(pageStart, pageStart + MARKET_PAGE_SIZE);
    const htmlRows = visibleItems.map(p => {
        let pClass = `pos-${p.pos.toLowerCase()}`;
        if (marketMode === 'buy') {
            const canRep = state.stats.rep >= p.rep;
            const canBuyBasic = canRep && state.economy.coins >= p.priceBasic;
            const canBuyPrem = state.economy.premium >= p.pricePrem;
            
            const btnBasicClass = canBuyBasic ? 'btn-action px-2 py-1 text-[12px]' : 'bg-slate-700 text-slate-400 font-bold border border-slate-600 rounded px-2 py-1 text-[12px]';
            const btnPremClass = canBuyPrem ? 'btn-buy premium px-2 py-1 text-[12px]' : 'bg-slate-700 text-slate-400 font-bold border border-slate-600 rounded px-2 py-1 text-[12px]';
            
            return `
            <tr class="market-player-row">
                <td class="pl-4"><div class="flex items-center gap-2 font-bold text-white"><img loading="lazy" decoding="async" src="${p.img}" class="w-6 h-6 rounded-full border border-slate-600 flex-shrink-0">${p.name}</div></td>
                <td class="text-center"><span class="pos-badge ${pClass}">${p.pos}</span></td>
                <td class="font-bold text-white text-sm bg-slate-800/50 text-center">${p.ovr}</td>
                <td class="${canRep ? 'text-slate-400' : 'text-red-500 font-bold'} text-center">★ ${p.rep}</td>
                <td class="font-mono text-green-400 text-right pr-4">€${formatM(p.priceBasic)}</td>
                <td class="font-mono text-yellow-400 text-right pr-4">◈${p.pricePrem.toLocaleString()}</td>
                <td class="text-center"><div class="flex gap-1 justify-center"><button class="${btnBasicClass}" data-market-action="buy" data-player-id="${p.id}" data-currency="basic">FICHAR</button><button class="${btnPremClass}" data-market-action="buy" data-player-id="${p.id}" data-currency="premium">PREMIUM</button><button class="text-xs bg-slate-700 px-1.5 py-1 rounded hover:bg-slate-600 text-white cursor-pointer" data-market-action="info" data-player-id="${p.id}">ℹ</button></div></td>
            </tr>`;
        } else {
            const sellValue = Math.floor(p.priceBasic * 0.6);
            return `
            <tr class="market-player-row">
                <td class="pl-4"><div class="flex items-center gap-2 font-bold text-white"><img loading="lazy" decoding="async" src="${p.img}" class="w-6 h-6 rounded-full border border-slate-600 flex-shrink-0">${p.name}</div></td>
                <td class="text-center"><span class="pos-badge ${pClass}">${p.pos}</span></td>
                <td class="font-bold text-white text-sm bg-slate-800/50 text-center">${p.ovr}</td>
                <td class="font-mono text-green-400 text-right pr-4 font-bold">+ €${formatM(sellValue)}</td>
                <td class="text-center"><div class="flex gap-2 justify-center"><button class="bg-red-600 hover:bg-red-500 text-white font-bold py-1.5 px-4 rounded text-xs shadow-lg transition" data-market-action="sell" data-player-id="${p.id}" data-sell-value="${sellValue}">VENDER</button><button class="text-xs bg-slate-700 px-2 py-1.5 rounded hover:bg-slate-600 text-white cursor-pointer transition" data-market-action="info" data-player-id="${p.id}">ℹ INFO</button></div></td>
            </tr>`;
        }
    });
    tbody.innerHTML = htmlRows.join('');
    renderMarketPager(items.length, pageStart);
}

function renderMarketPager(totalItems, pageStart) {
    const status = document.getElementById('market-page-status');
    const previous = document.getElementById('market-page-previous');
    const next = document.getElementById('market-page-next');
    const pageCount = Math.max(1, Math.ceil(totalItems / MARKET_PAGE_SIZE));
    if (status) {
        status.textContent = totalItems
            ? `Mostrando ${pageStart + 1}-${Math.min(pageStart + MARKET_PAGE_SIZE, totalItems)} de ${totalItems}`
            : '0 resultados';
    }
    if (previous) previous.disabled = marketPage <= 0;
    if (next) next.disabled = marketPage >= pageCount - 1;
}

const marketTbody = document.getElementById('market-tbody');
if (marketTbody) {
    marketTbody.addEventListener('click', event => {
        const button = event.target.closest('[data-market-action]');
        if (!button) return;
        const playerId = Number(button.dataset.playerId);
        if (button.dataset.marketAction === 'buy') buyPlayer(playerId, button.dataset.currency);
        else if (button.dataset.marketAction === 'sell') sellPlayer(playerId, Number(button.dataset.sellValue));
        else if (button.dataset.marketAction === 'info') showPlayerInfo(playerId);
    });
}

let marketSearchTimer = null;
const marketSearchInput = document.getElementById('market-search');
if (marketSearchInput) {
    marketSearchInput.removeAttribute('oninput');
    marketSearchInput.addEventListener('input', () => {
        window.clearTimeout(marketSearchTimer);
        marketSearchTimer = window.setTimeout(() => {
            marketPage = 0;
            filterMarket();
        }, MARKET_SEARCH_DEBOUNCE_MS);
    });
}

const marketPager = document.getElementById('market-pagination');
if (marketPager) {
    marketPager.addEventListener('click', event => {
        const button = event.target.closest('[data-market-page]');
        if (!button || button.disabled) return;
        marketPage += button.dataset.marketPage === 'next' ? 1 : -1;
        filterMarket();
    });
}

window.buyPlayer = function (id, curr) {
    const p = PLAYERS_BY_ID.get(id);
    if (!p) return showAlert("No se ha encontrado el jugador seleccionado.");

    if (state.roster.some(r => r.id === id)) return showAlert(`${p.name} ya está en tu plantilla.`);

    // Only verify reputation for 'basic' purchases. Premium skips reputation block!
    if (curr === 'basic' && state.stats.rep < p.rep) {
        return showAlert(`Reputación Insuficiente para Fichaje Estándar (Req: ★ ${p.rep}).`);
    }

    if (curr === 'basic') {
        if (state.economy.coins < p.priceBasic) return showAlert("Presupuesto del club insuficiente.");
        state.economy.coins -= p.priceBasic;
    } else {
        if (state.economy.premium < p.pricePrem) return showAlert("Moneda Premium insuficiente.");
        state.economy.premium -= p.pricePrem;
    }

    let newPlayer = JSON.parse(JSON.stringify(p));
    newPlayer.con = 100;
    newPlayer.morale = 100;

    state.roster.push(newPlayer);
    const emptySlot = state.lineup.findIndex(slot => slot === null);
    if (emptySlot !== -1) state.lineup[emptySlot] = p.id;

    addEmail('Director Deportivo', `Fichaje Cerrado: ${p.name}`, `Hemos llegado a un acuerdo y el jugador se incorpora al club.`);
    saveState(); filterMarket();
}

const MIN_ROSTER_SIZE = 11;
window.sellPlayer = function (id, sellValue) {
    if (isSentOff(id)) return showAlert('No puedes vender a un expulsado hasta que acabe el partido.');
    if (state.roster.length <= MIN_ROSTER_SIZE) return showAlert(`No puedes vender: necesitas al menos ${MIN_ROSTER_SIZE} jugadores en plantilla.`);
    showConfirm(`¿Vender al jugador y añadir €${(sellValue / 1000000).toFixed(1)}M al club?`, () => {
        if (state.roster.length <= MIN_ROSTER_SIZE || !state.roster.some(p => p.id === id)) return;
        state.economy.coins += sellValue;
        state.roster = state.roster.filter(p => p.id !== id);
        for (let i = 0; i < state.lineup.length; i++) { if (state.lineup[i] === id) state.lineup[i] = null; }
        saveState(); filterMarket();
    });
}

window.buyIAP = function () { document.getElementById('modal-store').classList.remove('hidden'); renderCart(); }

/* =========================================================================
   TIENDA SIMULADA (1 PAQUETE A LA VEZ, GRATIS Y SIN DINERO REAL)
   ========================================================================= */
let selectedPack = null; // { amount: number } o null

window.selectPack = function (amount) {
    // Solo un paquete a la vez: si ya está seleccionado el mismo, deseleccionar
    selectedPack = selectedPack && selectedPack.amount === amount ? null : { amount };
    renderCart();
}

window.clearCart = function () {
    selectedPack = null;
    renderCart();
}

function showMatchPost(isHome, myMatch, hG, aG, hXG, aXG) {
    document.getElementById('match-modal').classList.add('hidden');
    document.getElementById('match-post').classList.remove('hidden');

    const titleEl = document.getElementById('post-title');
    const msgEl = document.getElementById('post-message');
    const bgEl = document.getElementById('post-bg');

    let isWin = false, isDraw = false;
    if (isHome) {
        if (hG > aG) isWin = true;
        else if (hG === aG) isDraw = true;
    } else {
        if (aG > hG) isWin = true;
        else if (hG === aG) isDraw = true;
    }

    if (isWin) {
        titleEl.textContent = "VICTORIA";
        titleEl.className = "text-5xl font-gaming text-green-400 mb-4 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(74,222,128,0.8)]";
        msgEl.innerHTML = "Excelente planteamiento táctico.<br>Sumamos 3 puntos clave.";
        bgEl.className = "glass-panel p-12 rounded-2xl max-w-2xl w-full text-center border-t-8 border-green-500 shadow-[0_0_80px_rgba(74,222,128,0.2)]";
        playSFX('win');
    } else if (isDraw) {
        titleEl.textContent = "EMPATE";
        titleEl.className = "text-5xl font-gaming text-yellow-500 mb-4 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(234,179,8,0.8)]";
        msgEl.innerHTML = "Reparto de puntos.<br>Hay margen de mejora.";
        bgEl.className = "glass-panel p-12 rounded-2xl max-w-2xl w-full text-center border-t-8 border-yellow-500 shadow-[0_0_80px_rgba(234,179,8,0.2)]";
    } else {
        titleEl.textContent = "DERROTA";
        titleEl.className = "text-5xl font-gaming text-red-500 mb-4 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]";
        msgEl.innerHTML = "El equipo no estuvo a la altura.<br>Toca revisar la táctica.";
        bgEl.className = "glass-panel p-12 rounded-2xl max-w-2xl w-full text-center border-t-8 border-red-500 shadow-[0_0_80px_rgba(239,68,68,0.2)]";
        playSFX('lose');
    }
}

function renderCart() {
    const listEl = document.getElementById('cart-items-list');
    const totalEl = document.getElementById('cart-total');
    const claimBtn = document.getElementById('btn-claim-pack');
    if (!listEl || !totalEl || !claimBtn) return;

    // Actualizar selección visual de packs
    document.querySelectorAll('.store-pack').forEach(el => {
        el.classList.toggle('selected', selectedPack !== null && Number(el.dataset.pack) === selectedPack.amount);
    });

    const amountText = selectedPack ? selectedPack.amount.toLocaleString() : '0';
    listEl.innerHTML = selectedPack
        ? `<div class="bg-[var(--ui-card)] p-3 rounded border border-yellow-500/30 text-sm text-yellow-400 font-mono font-bold">${amountText} Monedas</div>`
        : '<div class="text-sky-500 text-xs text-center italic">Ningún paquete seleccionado</div>';
    totalEl.textContent = amountText;

    claimBtn.disabled = !selectedPack;
    claimBtn.classList.toggle('opacity-50', !selectedPack);
    claimBtn.classList.toggle('cursor-not-allowed', !selectedPack);
}

window.closeStore = function () {
    document.getElementById('modal-store').classList.add('hidden');
    clearCart();
}

window.claimSelectedPack = function () {
    if (!selectedPack) return showAlert("Selecciona un paquete de monedas.");
    const amount = selectedPack.amount;
    state.economy.premium += amount;
    saveState();
    closeStore();
    showAlert(`+${amount.toLocaleString()} Monedas Premium ficticias añadidas. No se ha cobrado nada.`);
}

/* =========================================================================
   MOTOR DE PARTIDO AVANZADO FM — ESTILO FOOTBALL MANAGER
   ========================================================================= */
let matchState = {
    mG: 0, oG: 0, min: 0, myProb: 0, oppProb: 0, interval: null, talkMod: 0, isHome: true,
    stats: { hPoss: 50, aPoss: 50, hShots: 0, aShots: 0, hSot: 0, aSot: 0, hCorners: 0, aCorners: 0, hFouls: 0, aFouls: 0, hXG: 0, aXG: 0 },
    events: [], pitchTokens: [], pitchInterval: null, paused: false, playbackRate: 1,
    dominanceSide: null, dominanceMinutes: 0, matchEndMinute: 90, fastForward: false
};
let currentOpponent = null;
let matchHudAlertTimer = null;

/* ---------- Formation rendering helpers ---------- */
function getFormationPositions442() {
    return [
        { row: 'POR', slots: [{ x: 50, y: 92 }] },
        { row: 'DEF', slots: [{ x: 15, y: 72 }, { x: 38, y: 72 }, { x: 62, y: 72 }, { x: 85, y: 72 }] },
        { row: 'MED', slots: [{ x: 15, y: 45 }, { x: 38, y: 45 }, { x: 62, y: 45 }, { x: 85, y: 45 }] },
        { row: 'DEL', slots: [{ x: 35, y: 18 }, { x: 65, y: 18 }] }
    ];
}

function renderFormationPanel(containerId, players, teamColor) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const sorted = [];
    const posOrder = { POR: 0, DEF: 1, MED: 2, DEL: 3 };
    players.sort((a, b) => (posOrder[a.pos] || 0) - (posOrder[b.pos] || 0));

    players.forEach((p, i) => {
        const ovr = p.ovr || calcPlayerOVR(p);
        const ratingClass = ovr >= 80 ? 'fm-rating-good' : ovr >= 65 ? 'fm-rating-avg' : 'fm-rating-bad';
        const div = document.createElement('div');
        div.className = 'fm-formation-player';
        div.innerHTML = `
            <div class="fm-formation-shirt" style="background-image:${p.img ? `url('${p.img}'), ` : ''}var(--ui-no-photo);background-color:${teamColor || '#1e293b'}">
                <span class="fm-formation-ovr">${ovr}</span>
            </div>
            <div class="fm-formation-info">
                <div class="fm-formation-name">${escapeHTML(p.name)}</div>
                <div class="fm-formation-pos">${p.pos}</div>
            </div>
            <span class="fm-formation-rating ${ratingClass}">${(6 + Math.random() * 2.5).toFixed(1)}</span>
        `;
        container.appendChild(div);
    });
}

function generateAIPlayers(teamName, ovr) {
    const positions = ['POR', 'DEF', 'DEF', 'DEF', 'DEF', 'MED', 'MED', 'MED', 'MED', 'DEL', 'DEL'];
    const players = [];
    const usedIds = new Set();
    for (let i = 0; i < 11; i++) {
        const pos = positions[i];
        const candidates = (PLAYERS_BY_POSITION.get(pos) || []).filter(p => !usedIds.has(p.id));
        if (candidates.length > 0) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            usedIds.add(pick.id);
            const pOvr = pick.ovr || calcPlayerOVR(pick);
            players.push({ name: pick.name, pos: pick.pos, ovr: pOvr, img: pick.img || '' });
        } else {
            const allPos = PLAYERS_DB.filter(p => !usedIds.has(p.id));
            if (allPos.length > 0) {
                const pick = allPos[Math.floor(Math.random() * allPos.length)];
                usedIds.add(pick.id);
                const pOvr = pick.ovr || calcPlayerOVR(pick);
                players.push({ name: pick.name, pos: pos, ovr: pOvr, img: pick.img || '' });
            } else {
                const pOvr = Math.max(40, ovr + Math.floor(Math.random() * 15) - 7);
                players.push({ name: 'Jugador ' + (i + 1), pos: pos, ovr: pOvr, img: '' });
            }
        }
    }
    return players;
}

/* ---------- Match Events Tabs ---------- */
window.fmEvtTab = function (team) {
    document.getElementById('fm-evt-tab-home').className = 'fm-evt-tab' + (team === 'home' ? ' active' : '');
    document.getElementById('fm-evt-tab-away').className = 'fm-evt-tab' + (team === 'away' ? ' active' : '');
    renderMatchEvents(team);
};

function renderMatchEvents(filter) {
    const list = document.getElementById('fm-events-list');
    if (!list) return;
    const filtered = matchState.events.filter(e => filter === 'home' ? e.side === 'home' : e.side === 'away');
    if (filtered.length === 0) {
        list.innerHTML = '<div class="text-slate-500 text-[12px] text-center mt-4 italic">Sin eventos aún</div>';
        return;
    }
    list.innerHTML = filtered.map(e => `
        <div class="fm-event-item">
            <span class="fm-event-icon">${e.icon}</span>
            <span class="fm-event-text">${e.text}</span>
            <span class="fm-event-min">${formatMatchMinute(e.min)}</span>
        </div>
    `).join('');
}

function formatMatchMinute(minute) {
    return minute > 90 ? `90+${minute - 90}'` : `${minute}'`;
}

function setMatchPhase(phase) {
    matchState.phase = phase;
    const phaseLabels = {
        pre: 'Previa',
        first: '1ª Parte',
        halftime: 'Descanso',
        second: '2ª Parte',
        final: 'Final'
    };
    const label = document.getElementById('match-phase-label');
    if (label) label.textContent = phaseLabels[phase] || phaseLabels.pre;
    const pauseButton = document.getElementById('match-pause-button');
    if (pauseButton) {
        pauseButton.disabled = phase === 'halftime' || phase === 'final';
        if (phase === 'final') pauseButton.textContent = 'FINALIZADO';
        else if (!matchState.paused) pauseButton.textContent = 'PAUSAR';
    }
    const finishButton = document.getElementById('match-finish-now');
    if (finishButton) finishButton.disabled = phase === 'final';
}

function showMatchHudAlert(message, tone) {
    const alertEl = document.getElementById('match-hud-alert');
    if (!alertEl) return;
    window.clearTimeout(matchHudAlertTimer);
    alertEl.textContent = message;
    alertEl.className = `match-hud-alert alert-${tone || 'goal'} is-visible`;
    matchHudAlertTimer = window.setTimeout(() => alertEl.classList.remove('is-visible'), 2400);
}

function recordLocalMatchEvent(icon, text, side, alertMessage, alertTone) {
    matchState.events.push({ min: matchState.min, icon, text, side });
    if (alertMessage) showMatchHudAlert(alertMessage, alertTone);
}

function animateMatchScore() {
    ['sim-home-score', 'sim-away-score'].forEach(id => {
        const score = document.getElementById(id);
        if (!score) return;
        score.classList.remove('score-pop');
        void score.offsetWidth;
        score.classList.add('score-pop');
    });
}

/* ---------- Dugout toggle ---------- */
window.toggleDugout = function () {
    const content = document.getElementById('fm-dugout-content');
    if (content) content.classList.toggle('expanded');
};

/* ---------- Mini Pitch Token Animation ---------- */
function initPitchTokens() {
    const tokensDiv = document.getElementById('fm-pitch-tokens');
    if (!tokensDiv) return;
    tokensDiv.innerHTML = '';
    matchState.pitchTokens = [];

    // Home team tokens (left side)
    const homePositions = [
        { x: 5, y: 50 }, // GK
        { x: 15, y: 20 }, { x: 15, y: 40 }, { x: 15, y: 60 }, { x: 15, y: 80 }, // DEF
        { x: 30, y: 25 }, { x: 30, y: 45 }, { x: 30, y: 55 }, { x: 30, y: 75 }, // MID
        { x: 42, y: 35 }, { x: 42, y: 65 } // FWD
    ];
    // Away team tokens (right side)
    const awayPositions = [
        { x: 95, y: 50 },
        { x: 85, y: 20 }, { x: 85, y: 40 }, { x: 85, y: 60 }, { x: 85, y: 80 },
        { x: 70, y: 25 }, { x: 70, y: 45 }, { x: 70, y: 55 }, { x: 70, y: 75 },
        { x: 58, y: 35 }, { x: 58, y: 65 }
    ];

    homePositions.forEach((pos, i) => {
        const token = document.createElement('div');
        token.className = 'fm-pitch-token fm-pitch-token-home';
        token.innerHTML = `<span class="fm-pitch-token-number">${i + 1}</span>`;
        token.style.left = pos.x + '%';
        token.style.top = pos.y + '%';
        tokensDiv.appendChild(token);
        matchState.pitchTokens.push({ el: token, baseX: pos.x, baseY: pos.y, side: 'home' });
    });

    awayPositions.forEach((pos, i) => {
        const token = document.createElement('div');
        token.className = 'fm-pitch-token fm-pitch-token-away';
        token.innerHTML = `<span class="fm-pitch-token-number">${i + 1}</span>`;
        token.style.left = pos.x + '%';
        token.style.top = pos.y + '%';
        tokensDiv.appendChild(token);
        matchState.pitchTokens.push({ el: token, baseX: pos.x, baseY: pos.y, side: 'away' });
    });
}

/* Current tactical situation for pitch animation */
let pitchPhase = 'neutral'; // 'neutral', 'home-attack', 'away-attack', 'home-goal', 'away-goal', 'home-corner', 'away-corner'
let pitchPhaseTimer = 0;

function setPitchPhase(phase, duration) {
    pitchPhase = phase;
    pitchPhaseTimer = duration || 3;
}

function animatePitchTokens() {
    if (matchState.pitchInterval) clearInterval(matchState.pitchInterval);
    matchState.pitchInterval = setInterval(() => {
        const ball = document.getElementById('fm-pitch-ball');

        // Decay phase timer
        if (pitchPhaseTimer > 0) pitchPhaseTimer--;
        if (pitchPhaseTimer <= 0 && pitchPhase !== 'neutral') pitchPhase = 'neutral';

        // Decide ball zone based on possession and phase
        let ballX, ballY;
        const hPoss = matchState.stats.hPoss || 50;

        if (pitchPhase === 'home-goal') {
            // Ball IN the away goal net (far right)
            ballX = 96 + Math.random() * 3;
            ballY = 44 + Math.random() * 12;
        } else if (pitchPhase === 'away-goal') {
            // Ball IN the home goal net (far left)
            ballX = 1 + Math.random() * 3;
            ballY = 44 + Math.random() * 12;
        } else if (pitchPhase === 'home-attack') {
            ballX = 62 + Math.random() * 28;
            ballY = 20 + Math.random() * 60;
        } else if (pitchPhase === 'away-attack') {
            ballX = 10 + Math.random() * 28;
            ballY = 20 + Math.random() * 60;
        } else if (pitchPhase === 'home-corner') {
            ballX = 94 + Math.random() * 4;
            ballY = Math.random() < 0.5 ? 3 + Math.random() * 6 : 91 + Math.random() * 6;
        } else if (pitchPhase === 'away-corner') {
            ballX = 2 + Math.random() * 4;
            ballY = Math.random() < 0.5 ? 3 + Math.random() * 6 : 91 + Math.random() * 6;
        } else {
            // Neutral - possession-weighted drift
            const possWeight = (hPoss - 50) / 50;
            ballX = 50 + possWeight * 25 + (Math.random() - 0.5) * 28;
            ballY = 15 + Math.random() * 70;
        }
        ballX = Math.max(1, Math.min(99, ballX));
        ballY = Math.max(3, Math.min(97, ballY));

        if (ball) {
            ball.style.left = ballX + '%';
            ball.style.top = ballY + '%';
        }

        // Compute team block shifts based on phase and possession
        let homeBlockX = 0, awayBlockX = 0;
        const possShift = (hPoss - 50) * 0.18;
        homeBlockX += possShift;
        awayBlockX -= possShift;

        const isGoalPhase = pitchPhase === 'home-goal' || pitchPhase === 'away-goal';

        if (pitchPhase === 'home-attack' || pitchPhase === 'home-goal' || pitchPhase === 'home-corner') {
            homeBlockX += 15;
            awayBlockX -= 8;
        } else if (pitchPhase === 'away-attack' || pitchPhase === 'away-goal' || pitchPhase === 'away-corner') {
            awayBlockX -= 15;
            homeBlockX += 8;
        }

        matchState.pitchTokens.forEach((t, idx) => {
            const isGK = t.baseY === 50 && (t.baseX === 5 || t.baseX === 95);
            const isAttacker = t.side === 'home' ? (t.baseX >= 42) : (t.baseX <= 58);

            let newX, newY;

            // Goalkeepers stay near their goal
            if (isGK) {
                if (t.side === 'home') {
                    newX = 4 + (Math.random() - 0.5) * 3;
                    newY = 45 + Math.random() * 10;
                } else {
                    newX = 96 + (Math.random() - 0.5) * 3;
                    newY = 45 + Math.random() * 10;
                }
                // GK dives toward ball when goal phase targets their goal
                if ((pitchPhase === 'away-goal' && t.side === 'home') || (pitchPhase === 'home-goal' && t.side === 'away')) {
                    newY += (ballY - newY) * 0.5;
                }
            }
            // Attackers rush to goal on goal phases
            else if (isGoalPhase && isAttacker) {
                const attackingSide = pitchPhase === 'home-goal' ? 'home' : 'away';
                if (t.side === attackingSide) {
                    // Rush toward the goal mouth - cluster near ball
                    newX = ballX + (Math.random() - 0.5) * 12;
                    newY = ballY + (Math.random() - 0.5) * 18;
                } else {
                    // Defending team retreats to own goal area
                    const goalX = t.side === 'home' ? 10 : 90;
                    newX = goalX + (Math.random() - 0.5) * 14;
                    newY = 30 + Math.random() * 40;
                }
            }
            // Normal positioning with block shift
            else {
                const shift = t.side === 'home' ? homeBlockX : awayBlockX;
                const jitterX = (Math.random() - 0.5) * 4;
                const jitterY = (Math.random() - 0.5) * 5;
                newX = t.baseX + shift + jitterX;
                newY = t.baseY + jitterY;

                // Pull towards ball - stronger when closer or during attacks
                const distToBall = Math.sqrt(Math.pow(newX - ballX, 2) + Math.pow(newY - ballY, 2));
                let pullFactor;
                if (pitchPhase.includes('attack') || pitchPhase.includes('corner')) {
                    pullFactor = distToBall < 25 ? 0.25 : 0.1;
                } else {
                    pullFactor = distToBall < 20 ? 0.15 : 0.05;
                }
                newX += (ballX - newX) * pullFactor;
                newY += (ballY - newY) * pullFactor;
            }

            // Ensure home tokens stay mostly on left half, away on right (soft constraint)
            if (!isGoalPhase) {
                if (t.side === 'home') newX = Math.min(newX, 78);
                else newX = Math.max(newX, 22);
            }

            // Clamp to pitch
            newX = Math.max(1, Math.min(99, newX));
            newY = Math.max(3, Math.min(97, newY));

            t.el.style.left = newX + '%';
            t.el.style.top = newY + '%';
        });
    }, 700);
}

function stopPitchAnimation() {
    if (matchState.pitchInterval) {
        clearInterval(matchState.pitchInterval);
        matchState.pitchInterval = null;
    }
}

/* ---------- Stats UI Update ---------- */
function updateMatchStatsUI() {
    const s = matchState.stats;

    // Possession
    const hp = document.getElementById('fm-stat-poss-home');
    const ap = document.getElementById('fm-stat-poss-away');
    if (hp) hp.textContent = s.hPoss + '%';
    if (ap) ap.textContent = s.aPoss + '%';
    const bph = document.getElementById('fm-bar-poss-h');
    const bpa = document.getElementById('fm-bar-poss-a');
    if (bph) bph.style.width = s.hPoss + '%';
    if (bpa) bpa.style.width = s.aPoss + '%';

    // Shots
    const sh = document.getElementById('fm-stat-shots-home');
    const sa = document.getElementById('fm-stat-shots-away');
    if (sh) sh.textContent = s.hShots;
    if (sa) sa.textContent = s.aShots;
    const totalS = s.hShots + s.aShots || 1;
    const bsh = document.getElementById('fm-bar-shots-h');
    const bsa = document.getElementById('fm-bar-shots-a');
    if (bsh) bsh.style.width = ((s.hShots / totalS) * 100) + '%';
    if (bsa) bsa.style.width = ((s.aShots / totalS) * 100) + '%';

    // Shots on Target
    const soth = document.getElementById('fm-stat-sot-home');
    const sota = document.getElementById('fm-stat-sot-away');
    if (soth) soth.textContent = s.hSot;
    if (sota) sota.textContent = s.aSot;
    const totalSot = s.hSot + s.aSot || 1;
    const bsoth = document.getElementById('fm-bar-sot-h');
    const bsota = document.getElementById('fm-bar-sot-a');
    if (bsoth) bsoth.style.width = ((s.hSot / totalSot) * 100) + '%';
    if (bsota) bsota.style.width = ((s.aSot / totalSot) * 100) + '%';

    // xG
    const xgh = document.getElementById('fm-stat-xg-home');
    const xga = document.getElementById('fm-stat-xg-away');
    if (xgh) xgh.textContent = s.hXG.toFixed(2);
    if (xga) xga.textContent = s.aXG.toFixed(2);
    const totalXG = s.hXG + s.aXG || 1;
    const bxgh = document.getElementById('fm-bar-xg-h');
    const bxga = document.getElementById('fm-bar-xg-a');
    if (bxgh) bxgh.style.width = ((s.hXG / totalXG) * 100) + '%';
    if (bxga) bxga.style.width = ((s.aXG / totalXG) * 100) + '%';

    // Corners
    const ch = document.getElementById('fm-stat-corners-home');
    const ca = document.getElementById('fm-stat-corners-away');
    if (ch) ch.textContent = s.hCorners;
    if (ca) ca.textContent = s.aCorners;
    const totalC = s.hCorners + s.aCorners || 1;
    const bch = document.getElementById('fm-bar-corners-h');
    const bca = document.getElementById('fm-bar-corners-a');
    if (bch) bch.style.width = ((s.hCorners / totalC) * 100) + '%';
    if (bca) bca.style.width = ((s.aCorners / totalC) * 100) + '%';

    const fh = document.getElementById('fm-stat-fouls-home');
    const fa = document.getElementById('fm-stat-fouls-away');
    if (fh) fh.textContent = s.hFouls;
    if (fa) fa.textContent = s.aFouls;
    const totalF = s.hFouls + s.aFouls || 1;
    const bfh = document.getElementById('fm-bar-fouls-h');
    const bfa = document.getElementById('fm-bar-fouls-a');
    if (bfh) bfh.style.width = ((s.hFouls / totalF) * 100) + '%';
    if (bfa) bfa.style.width = ((s.aFouls / totalF) * 100) + '%';
}

window.setMatchPlaybackRate = function (rate) {
    const allowedRates = [1, 2, 4];
    if (!allowedRates.includes(rate) || matchState.phase === 'final') return;
    matchState.playbackRate = rate;
    document.querySelectorAll('[data-match-rate]').forEach(button => {
        button.setAttribute('aria-pressed', Number(button.dataset.matchRate) === rate ? 'true' : 'false');
    });
    if (matchState.interval && !matchState.paused) {
        const target = matchState._targetMinute || 90;
        clearInterval(matchState.interval);
        matchState.interval = null;
        runMatchLoop(target);
    }
};

window.toggleMatchPause = function () {
    if (matchState.phase === 'halftime' || matchState.phase === 'final') return;
    const button = document.getElementById('match-pause-button');
    if (matchState.paused) {
        matchState.paused = false;
        matchState.fastForward = false;
        if (button) button.textContent = 'PAUSAR';
        if (matchState.pitchTokens.length) animatePitchTokens();
        runMatchLoop(matchState._targetMinute || 90);
        return;
    }
    if (!matchState.interval) return;
    clearInterval(matchState.interval);
    matchState.interval = null;
    matchState.paused = true;
    stopPitchAnimation();
    if (button) button.textContent = 'REANUDAR';
};

window.finishMatchNow = function () {
    if (matchState.phase === 'final' || !currentOpponent) return;
    if (matchState.interval) clearInterval(matchState.interval);
    matchState.interval = null;
    matchState.paused = false;
    matchState.fastForward = true;
    matchState.playbackRate = 20;
    stopPitchAnimation();
    const pauseButton = document.getElementById('match-pause-button');
    if (pauseButton) {
        pauseButton.disabled = true;
        pauseButton.textContent = 'SIMULANDO';
    }
    document.querySelectorAll('[data-match-rate]').forEach(button => { button.disabled = true; });
    runMatchLoop(90);
};

window.startMatch = function () {
    const problem = getLineupProblem();
    if (problem) return showAlert(problem);

    if (!state.nextFixtures || state.nextFixtures.length === 0) generateFixtures(state);

    let myMatch = state.nextFixtures.find(f => f.isUserMatch);
    if (!myMatch || state.stats.matchday > 38) {
        endSeason();
        return;
    }

    // Show speed selection modal
    document.getElementById('modal-match-speed').classList.remove('hidden');
}

window.selectMatchSpeed = function (speed) {
    if (pvpRoomId) return document.getElementById('modal-match-speed').classList.add('hidden');
    simSpeedMs = SIM_SPEED_MAP[speed] || 350;
    cancelOutgoingInvite();
    if (pending1v1Invite) reject1v1Invite();
    document.getElementById('modal-match-speed').classList.add('hidden');
    launchMatch();
}

function launchMatch() {
    const xi = getStartingXI();

    let myMatch = state.nextFixtures.find(f => f.isUserMatch);

    let isHome = myMatch.home === state.team.name;
    currentOpponent = state.league.find(t => t.name === (isHome ? myMatch.away : myMatch.home));
    localMatchActive = true;

    document.getElementById('app-layout').classList.add('hidden');
    document.getElementById('match-modal').classList.remove('hidden');
    document.getElementById('match-post').classList.add('hidden');
    document.getElementById('match-halftime').classList.add('hidden');
    setNowPlayingVisibility();

    const homeName = isHome ? state.team.name : currentOpponent.name;
    const awayName = isHome ? currentOpponent.name : state.team.name;

    document.getElementById('sim-home-name').textContent = homeName;
    document.getElementById('sim-away-name').textContent = awayName;

    // FM panel team labels
    const statHomeLbl = document.getElementById('fm-stat-home-name');
    const statAwayLbl = document.getElementById('fm-stat-away-name');
    if (statHomeLbl) statHomeLbl.textContent = homeName;
    if (statAwayLbl) statAwayLbl.textContent = awayName;
    const evtTabHome = document.getElementById('fm-evt-tab-home');
    const evtTabAway = document.getElementById('fm-evt-tab-away');
    if (evtTabHome) evtTabHome.textContent = homeName;
    if (evtTabAway) evtTabAway.textContent = awayName;
    const pitchLblH = document.getElementById('fm-pitch-label-home');
    const pitchLblA = document.getElementById('fm-pitch-label-away');
    if (pitchLblH) pitchLblH.textContent = homeName;
    if (pitchLblA) pitchLblA.textContent = awayName;

    const hTeam = isHome ? state.team : currentOpponent.badge;
    const aTeam = isHome ? currentOpponent.badge : state.team;

    document.getElementById('sim-home-shield').innerHTML = getBadgeHTML(homeName, hTeam.shape, hTeam.c1, hTeam.c2, "w-8 h-10 text-[12px]", hTeam.pattern);
    document.getElementById('sim-away-shield').innerHTML = getBadgeHTML(awayName, aTeam.shape, aTeam.c1, aTeam.c2, "w-8 h-10 text-[12px]", aTeam.pattern);

    const myOvr = getTeamOvr();

    // Cansancio Post Partido
    state.roster.forEach(p => { if (state.lineup.includes(p.id)) p.con = Math.max(10, p.con - 10); });

    matchState = {
        mG: 0, oG: 0, min: 0, talkMod: 0, isHome: isHome,
        myProb: Math.max(0.005, 0.08 + ((myOvr - currentOpponent.ovr) * 0.003)),
        oppProb: Math.max(0.005, 0.08 - ((myOvr - currentOpponent.ovr) * 0.003)),
        interval: null,
        stats: { hPoss: 50, aPoss: 50, hShots: 0, aShots: 0, hSot: 0, aSot: 0, hCorners: 0, aCorners: 0, hFouls: 0, aFouls: 0, hXG: 0, aXG: 0 },
        events: [], pitchTokens: [], pitchInterval: null, talkDone: false,
        paused: false, playbackRate: 1, dominanceSide: null, dominanceMinutes: 0,
        matchEndMinute: 91 + Math.floor(Math.random() * 4), fastForward: false,
        aiPlayers: generateAIPlayers(currentOpponent.name, currentOpponent.ovr), // Los mismos rivales todo el partido
        sanctioned: new Set(), // Expulsados y lesionados hoy: su baja empieza en la próxima jornada
        yellowBans: new Set()  // Llegan a 5 amarillas: se pierden el siguiente partido
    };
    pitchPhase = 'neutral';
    pitchPhaseTimer = 0;
    setMatchPhase('first');
    const hudAlert = document.getElementById('match-hud-alert');
    if (hudAlert) {
        hudAlert.textContent = '';
        hudAlert.className = 'match-hud-alert';
    }
    const pauseButton = document.getElementById('match-pause-button');
    if (pauseButton) {
        pauseButton.disabled = false;
        pauseButton.textContent = 'PAUSAR';
    }
    document.querySelectorAll('[data-match-rate]').forEach(button => {
        button.disabled = false;
        button.setAttribute('aria-pressed', Number(button.dataset.matchRate) === 1 ? 'true' : 'false');
    });

    // Re-enable motivar/bronca buttons for the new match
    const btnM = document.getElementById('btn-talk-motivar');
    const btnB = document.getElementById('btn-talk-bronca');
    [btnM, btnB].forEach(btn => {
        if (!btn) return;
        btn.disabled = false;
        btn.classList.remove('fm-dugout-btn-disabled');
    });
    if (btnM) btnM.onclick = function () { matchTalk('animar'); };
    if (btnB) btnB.onclick = function () { matchTalk('exigir'); };

    document.getElementById('sim-home-score').textContent = "0";
    document.getElementById('sim-away-score').textContent = "0";
    document.getElementById('match-progress').style.width = "0%";
    document.getElementById('match-time').textContent = "0'";
    document.getElementById('match-narrative').innerHTML = "<div class='text-blue-400 font-bold'>¡El árbitro señala el inicio del partido!</div>";

    // Render FM formation panels
    const myPlayers = xi.map(p => ({ name: p.name, pos: p.pos, ovr: getPlayerOVR(p), img: p.img || '' }));
    const aiPlayers = matchState.aiPlayers;
    if (isHome) {
        renderFormationPanel('fm-formation-home', myPlayers, hTeam.c1 || '#2563eb');
        renderFormationPanel('fm-formation-away', aiPlayers, aTeam.c1 || '#dc2626');
    } else {
        renderFormationPanel('fm-formation-home', aiPlayers, hTeam.c1 || '#2563eb');
        renderFormationPanel('fm-formation-away', myPlayers, aTeam.c1 || '#dc2626');
    }

    initPitchTokens();
    animatePitchTokens();
    runMatchLoop(45);
}

// ==========================================
// ANIMACIÓN DE GOL (2D + EFFECTS)
// ==========================================
// GOAL BROADCAST POPUP  Event-Based Architecture
// ==========================================
const goalPopupQueue = [];
let goalPopupActive = false;

function triggerGoalPopup(payload) {
    goalPopupQueue.push(payload);
    if (!goalPopupActive) {
        _processGoalQueue();
    }
}

function _processGoalQueue() {
    if (goalPopupQueue.length === 0) {
        goalPopupActive = false;
        return;
    }
    goalPopupActive = true;
    const payload = goalPopupQueue.shift();
    _showGoalBroadcast(payload);
}

function _showGoalBroadcast(payload) {
    const overlay = document.getElementById('goal-broadcast-popup');
    const card = document.getElementById('goal-broadcast-card');
    if (!overlay || !card) { goalPopupActive = false; return; }
    
    overlay.style.display = 'flex';
    overlay.classList.remove('goal-visible', 'goal-fading-out');
    card.classList.remove('goal-team-home', 'goal-team-away');
    
    const teamClass = payload.team === 'home' ? 'goal-team-home' : 'goal-team-away';
    card.classList.add(teamClass);
    
    const badgeEl = document.getElementById('goal-broadcast-badge');
    const scorerEl = document.getElementById('goal-broadcast-scorer');
    const assistEl = document.getElementById('goal-broadcast-assist');
    const scoreEl = document.getElementById('goal-broadcast-score');
    const minuteEl = document.getElementById('goal-broadcast-minute');
    
    if (badgeEl) badgeEl.innerHTML = payload.badgeHTML || '';
    if (scorerEl) scorerEl.textContent = payload.scorer || 'Jugador';
    if (assistEl) {
        assistEl.textContent = payload.assist ? `Asist: ${payload.assist}` : '';
        assistEl.style.display = payload.assist ? 'block' : 'none';
    }
    if (scoreEl) scoreEl.textContent = payload.newScore || '0 - 0';
    if (minuteEl) minuteEl.textContent = `Min ${payload.minute || 0}'`;
    
    document.body.classList.add('camera-shake');
    setTimeout(() => document.body.classList.remove('camera-shake'), 400);
    
    fireGoalConfetti();
    
    requestAnimationFrame(() => {
        overlay.classList.add('goal-visible');
    });
    
    setTimeout(() => {
        overlay.classList.remove('goal-visible');
        overlay.classList.add('goal-fading-out');
        setTimeout(() => {
            overlay.style.display = 'none';
            overlay.classList.remove('goal-fading-out');
            card.classList.remove('goal-team-home', 'goal-team-away');
            _processGoalQueue();
        }, 700);
    }, 3000);
}

function fireGoalConfetti() {
    const canvas = document.getElementById('goal-confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    for(let i = 0; i < 150; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height,
            r: Math.random() * 8 + 3,
            dx: Math.random() * 12 - 6,
            dy: Math.random() * -20 - 10,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`,
            tilt: Math.floor(Math.random() * 10) - 10,
            tiltAngleInc: (Math.random() * 0.07) + 0.05,
            tiltAngle: 0
        });
    }
    
    function animate() {
        ctx.clearRect(0,0, canvas.width, canvas.height);
        let active = false;
        particles.forEach(p => {
            p.tiltAngle += p.tiltAngleInc;
            p.y += (Math.cos(p.tiltAngle) + p.dy + p.r / 2) / 2;
            p.x += Math.sin(p.tiltAngle) * 2 + p.dx;
            p.dy += 0.3;
            
            if (p.y <= canvas.height) active = true;
            
            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r);
            ctx.stroke();
        });
        if (active) requestAnimationFrame(animate);
    }
    animate();
}

function fireConfetti() { fireGoalConfetti(); }
// ==========================================
// ADVANCED MATCH ENGINE (MINUTO A MINUTO)
// ==========================================
function runMatchLoop(targetMinute) {
    if (matchState.phase === 'final' || matchState.paused) return;
    if (matchState.interval) clearInterval(matchState.interval);
    matchState._targetMinute = targetMinute;
    const logDiv = document.getElementById('match-narrative');
    const commentary = [
        "Control del balón en el centro del campo.",
        "Cambio de orientación buscando la banda.",
        "Falta táctica dura para evitar el contraataque.",
        "Disparo lejano que se marcha por encima del travesaño.",
        "Intervención espectacular del guardameta enviando a córner.",
        "Corte providencial de la defensa en el último momento.",
        "Centro peligroso al área que no encuentra rematador.",
        "Posesión larga, durmiendo el partido.",
        "Presión muy intensa del equipo rival, forzando el error.",
        "Robo crucial en la medular.",
        "Pase al hueco excelente, pero el delantero estaba en fuera de juego.",
        "El tiro rebota en la barrera defensiva."
    ];

    matchState.interval = setInterval(() => {
        matchState.min++;
        document.getElementById('match-time').textContent = formatMatchMinute(matchState.min);
        document.getElementById('match-progress').style.width = `${Math.min(100, (matchState.min / 90) * 100)}%`;
        if (matchState.min > 45 && matchState.phase !== 'second') setMatchPhase('second');

        // Descanso / Medio Tiempo
        if (matchState.min >= 45 && targetMinute === 45) {
            clearInterval(matchState.interval);
            matchState.interval = null;
            stopPitchAnimation();
            setMatchPhase('halftime');
            logDiv.innerHTML += `<div class="mt-4 border-t border-slate-700 pt-2"><strong class="text-yellow-400 font-bold">45': Final de la primera mitad. Nos vamos al vestuario.</strong></div>`;
            logDiv.scrollTop = logDiv.scrollHeight;
            document.getElementById('match-halftime').classList.remove('hidden');
            matchState.events.push({ min: 45, icon: '⏱', text: 'Descanso', side: 'home' });
            updateMatchStatsUI();
            renderMatchEvents('home');
            const dugNarr = document.getElementById('fm-dugout-narrative');
            if (dugNarr) dugNarr.innerHTML = '<div class="text-yellow-400 text-[12px] font-bold">Descanso: Tiempo para ajustes.</div>';
            return;
        }

        // Final del Partido
        if (matchState.min >= matchState.matchEndMinute) {
            clearInterval(matchState.interval);
            matchState.interval = null;
            stopPitchAnimation();
            document.getElementById('match-time').textContent = formatMatchMinute(matchState.min);
            document.getElementById('match-progress').style.width = '100%';
            finishMatch(matchState.mG, matchState.oG);
            return;
        }

        // -- 1. EVALUAR JUGADORES Y CONDICIÓN (FATIGA PROGRESIVA) --
        const xi = getStartingXI().filter(p => !p.suspension);
        const aiPlayers = matchState.aiPlayers;
        
        // El jugador pierde condición a medida que avanza el partido (Modificado por Stamina/Físico)
        xi.forEach(p => {
            const staminaDrop = 0.05 + ((100 - (p.phy || 70)) * 0.002); 
            p.con = Math.max(5, (p.con || 100) - staminaDrop);
        });

        // Promedios por sectores (Ataque, Medio, Defensa, Portero)
        const myAtt = xi.filter(p => p.pos === 'DEL').reduce((acc, p) => acc + getPlayerOVR(p), 0) / (xi.filter(p => p.pos === 'DEL').length || 1);
        const myMid = xi.filter(p => p.pos === 'MED').reduce((acc, p) => acc + getPlayerOVR(p), 0) / (xi.filter(p => p.pos === 'MED').length || 1);
        const myDef = xi.filter(p => p.pos === 'DEF').reduce((acc, p) => acc + getPlayerOVR(p), 0) / (xi.filter(p => p.pos === 'DEF').length || 1);
        const myGk = xi.filter(p => p.pos === 'POR').reduce((acc, p) => acc + getPlayerOVR(p), 0) / (xi.filter(p => p.pos === 'POR').length || 1);
        
        const myAvgCon = xi.reduce((acc, p) => acc + (p.con || 100), 0) / (xi.length || 1);
        // La moral al máximo no cambia nada; por debajo resta hasta un 10 %
        const myAvgMorale = xi.reduce((acc, p) => acc + (p.morale ?? 100), 0) / (xi.length || 1);
        const moraleMod = 0.9 + (myAvgMorale / 1000);
        const myFatigueMod = (0.6 + (myAvgCon / 100) * 0.4) * moraleMod;

        // Rival promedios
        const oppAtt = currentOpponent.ovr + (Math.random() * 7 - 3.5);
        const oppMid = currentOpponent.ovr + (Math.random() * 7 - 3.5);
        const oppDef = currentOpponent.ovr + (Math.random() * 7 - 3.5);
        const oppGk = currentOpponent.ovr + (Math.random() * 7 - 3.5);
        
        const oppAvgCon = Math.max(20, 100 - (matchState.min * 0.25));
        const oppFatigueMod = (0.6 + (oppAvgCon / 100) * 0.4);

        // Charla en el descanso afecta rendimiento
        const matchTalkBonus = (matchState.talkMod || 0) * 50;

        const activeMyMid = (myMid * myFatigueMod) + matchTalkBonus;
        const activeOppMid = (oppMid * oppFatigueMod);

        // -- 2. CÁLCULO DE POSESIÓN ESTE MINUTO --
        const totalMidControl = activeMyMid + activeOppMid;
        const baseControlProb = activeMyMid / totalMidControl;
        const myMomentum = matchState.dominanceSide === 'user' && matchState.dominanceMinutes >= 3 ? 0.035 : 0;
        const oppMomentum = matchState.dominanceSide === 'opponent' && matchState.dominanceMinutes >= 3 ? 0.035 : 0;
        const myControlProb = Math.max(0.25, Math.min(0.75, baseControlProb + myMomentum - oppMomentum));

        const basePoss = myControlProb * 100;
        const previousUserPoss = matchState.isHome ? matchState.stats.hPoss : matchState.stats.aPoss;
        const smoothedUserPoss = Math.max(30, Math.min(70,
            Math.round((previousUserPoss * 0.72) + (basePoss * 0.28) + (Math.random() * 5 - 2.5))
        ));
        matchState.stats.hPoss = matchState.isHome ? smoothedUserPoss : 100 - smoothedUserPoss;
        matchState.stats.aPoss = 100 - matchState.stats.hPoss;

        const miPosesionActual = Math.random() < myControlProb;
        const possessionSide = miPosesionActual ? 'user' : 'opponent';
        if (matchState.dominanceSide === possessionSide) {
            matchState.dominanceMinutes++;
        } else {
            matchState.dominanceSide = possessionSide;
            matchState.dominanceMinutes = 1;
        }
        let eventText = "";
        let scoredThisMinute = false;
        let shotOccurred = false;

        // -- 3. RESOLUCIÓN DE ACCIONES OFENSIVAS --
        if (miPosesionActual) {
            const attackForce = (myAtt * myFatigueMod) + matchTalkBonus;
            const defenseForce = (oppDef * oppFatigueMod);
            
            const attackStreakBonus = matchState.dominanceMinutes >= 3 ? 0.025 : 0;
            const chanceProb = Math.max(0.07, Math.min(0.28, 0.16 + ((attackForce - defenseForce) * 0.004) + attackStreakBonus));

            if (Math.random() < chanceProb) {
                // Existe Remate
                shotOccurred = true;
                const xG = Math.max(0.08, Math.min(0.48, 0.22 + ((attackForce - defenseForce) * 0.008) + attackStreakBonus));
                if (matchState.isHome) { matchState.stats.hShots++; matchState.stats.hXG += xG; }
                else { matchState.stats.aShots++; matchState.stats.aXG += xG; }

                // Supera al Portero?
                const goalProb = xG * Math.max(0.28, 1.15 - (oppGk / 150));
                
                if (Math.random() < goalProb) {
                    // ¡GOL NUESTRO!
                    matchState.mG++;
                    scoredThisMinute = true;
                    if (matchState.isHome) matchState.stats.hSot++; else matchState.stats.aSot++;
                    
                    const attackers = xi.filter(p => ['DEL', 'MED'].includes(p.pos));
                    const scorer = attackers.length > 0 ? attackers[Math.floor(Math.random() * attackers.length)] : { name: "el jugador", id: 0 };
                    const assistCands = xi.filter(p => p.id !== scorer.id && p.pos !== 'POR');
                    const assist = (assistCands.length > 0 && Math.random() > 0.4) ? assistCands[Math.floor(Math.random() * assistCands.length)] : null;
                    
                    eventText = `<span class="text-green-400 font-bold">¡GOL! Excelente finalización de ${scorer.name}.</span>`;
                    const goalSide = matchState.isHome ? 'home' : 'away';
                    
                    recordLocalMatchEvent('⚽', `GOL — ${scorer.name}`, goalSide, `¡GOL! ${scorer.name}`, 'goal');
                    setPitchPhase(matchState.isHome ? 'home-goal' : 'away-goal', 4);
                    
                    // Disparar animación en pantalla
                    // === EVENTO DE GOL (Multiplayer-Ready) ===
                    const homeScore1 = matchState.isHome ? matchState.mG : matchState.oG;
                    const awayScore1 = matchState.isHome ? matchState.oG : matchState.mG;
                    const goalPayload = {
                        type: 'GOAL',
                        team: goalSide,
                        scorer: scorer.name,
                        assist: assist ? assist.name : null,
                        minute: matchState.min,
                        newScore: `${homeScore1} - ${awayScore1}`,
                        badgeHTML: document.getElementById(goalSide === 'home' ? 'sim-home-shield' : 'sim-away-shield').innerHTML
                    };
                    if (!matchState.fastForward) triggerGoalPopup(goalPayload);
                } else {
                    // Paradón o Fallo
                    if (Math.random() < 0.5) {
                        if (matchState.isHome) matchState.stats.hSot++; else matchState.stats.aSot++;
                        eventText = `Remate espectacular de ${xi.filter(p => p.pos === 'DEL')[0]?.name || 'nuestro punta'}, pero el portero hace un paradón.`;
                        recordLocalMatchEvent('🧤', 'Parada del portero rival tras un remate a puerta', matchState.isHome ? 'home' : 'away', 'PARADA DECISIVA', 'save');
                        setPitchPhase(matchState.isHome ? 'home-attack' : 'away-attack', 2);
                    } else {
                        eventText = `Disparo potente que se va desviado por centímetros.`;
                        recordLocalMatchEvent(xG >= 0.3 ? '🥅' : '⚽', xG >= 0.3 ? 'Ocasión clara que se marcha desviada' : 'Remate fuera de los tres palos', matchState.isHome ? 'home' : 'away');
                        setPitchPhase(matchState.isHome ? 'home-attack' : 'away-attack', 2);
                    }
                }
            }
        } else {
            // Posesión Rival
            const attackForce = (oppAtt * oppFatigueMod);
            const defenseForce = (myDef * myFatigueMod) + matchTalkBonus;
            
            const attackStreakBonus = matchState.dominanceMinutes >= 3 ? 0.025 : 0;
            const chanceProb = Math.max(0.07, Math.min(0.28, 0.16 + ((attackForce - defenseForce) * 0.004) + attackStreakBonus));

            if (Math.random() < chanceProb) {
                // Ocasión Rival
                shotOccurred = true;
                const xG = Math.max(0.08, Math.min(0.48, 0.22 + ((attackForce - defenseForce) * 0.008) + attackStreakBonus));
                if (matchState.isHome) { matchState.stats.aShots++; matchState.stats.aXG += xG; }
                else { matchState.stats.hShots++; matchState.stats.hXG += xG; }

                const goalProb = xG * Math.max(0.28, 1.15 - (myGk / 150 * myFatigueMod));

                if (Math.random() < goalProb) {
                    // ¡GOL RIVAL!
                    matchState.oG++;
                    scoredThisMinute = true;
                    if (matchState.isHome) matchState.stats.aSot++; else matchState.stats.hSot++;
                    
                    const attackers = aiPlayers.filter(p => ['DEL', 'MED'].includes(p.pos));
                    const scorer = attackers.length > 0 ? attackers[Math.floor(Math.random() * attackers.length)] : { name: "el delantero", id: 0 };
                    const assistCands = aiPlayers.filter(p => p.name !== scorer.name);
                    const assist = (assistCands.length > 0 && Math.random() > 0.4) ? assistCands[Math.floor(Math.random() * assistCands.length)] : null;
                    
                    eventText = `<span class="text-red-400 font-bold">¡Gol del equipo rival! Error defensivo letal que culmina ${scorer.name}.</span>`;
                    const goalSide = matchState.isHome ? 'away' : 'home';
                    
                    recordLocalMatchEvent('⚽', `GOL — ${scorer.name}`, goalSide, `GOL DEL RIVAL — ${scorer.name}`, 'goal');
                    setPitchPhase(matchState.isHome ? 'away-goal' : 'home-goal', 4);
                    
                    // === EVENTO DE GOL RIVAL (Multiplayer-Ready) ===
                    const homeScore2 = matchState.isHome ? matchState.mG : matchState.oG;
                    const awayScore2 = matchState.isHome ? matchState.oG : matchState.mG;
                    const goalPayload2 = {
                        type: 'GOAL',
                        team: goalSide,
                        scorer: scorer.name,
                        assist: assist ? assist.name : null,
                        minute: matchState.min,
                        newScore: `${homeScore2} - ${awayScore2}`,
                        badgeHTML: document.getElementById(goalSide === 'home' ? 'sim-home-shield' : 'sim-away-shield').innerHTML
                    };
                    if (!matchState.fastForward) triggerGoalPopup(goalPayload2);
                } else {
                    // Parada de nuestro portero o fuera
                    if (Math.random() < 0.5) {
                        if (matchState.isHome) matchState.stats.aSot++; else matchState.stats.hSot++;
                        eventText = `¡Extraordinaria parada de nuestro portero para evitar el gol rival!`;
                        recordLocalMatchEvent('🧤', 'El portero local detiene un remate peligroso', matchState.isHome ? 'away' : 'home', 'PARADA DECISIVA', 'save');
                        setPitchPhase(matchState.isHome ? 'away-attack' : 'home-attack', 2);
                    } else {
                        eventText = `Susto en nuestra área. El rebote sale fuera por suerte.`;
                        recordLocalMatchEvent(xG >= 0.3 ? '🥅' : '⚽', xG >= 0.3 ? 'Ocasión clara rival, fuera por poco' : 'Remate rival fuera', matchState.isHome ? 'away' : 'home');
                        setPitchPhase(matchState.isHome ? 'away-attack' : 'home-attack', 2);
                    }
                }
            }
        }

        if (shotOccurred && !scoredThisMinute && Math.random() < 0.12) {
            const cornerForUser = miPosesionActual;
            const cornerTeamIsHome = cornerForUser === matchState.isHome;
            const cornerSide = cornerTeamIsHome ? 'home' : 'away';
            if (cornerTeamIsHome) matchState.stats.hCorners++;
            else matchState.stats.aCorners++;
            eventText = `Córner para ${cornerForUser ? 'nuestro equipo' : 'el rival'}.`;
            recordLocalMatchEvent('🚩', `Córner para ${cornerForUser ? 'nuestro equipo' : 'el rival'}`, cornerSide);
            setPitchPhase(cornerTeamIsHome ? 'home-corner' : 'away-corner', 2);
        }

        // Faltas, tarjetas y lesiones ocasionales, ligadas al duelo por la posesión.
        let foulOccurred = false;
        if (Math.random() < 0.16) {
            foulOccurred = true;
            const foulTeamIsUser = !miPosesionActual;
            const foulTeamIsHome = foulTeamIsUser === matchState.isHome;
            const foulSide = foulTeamIsHome ? 'home' : 'away';
            if (foulTeamIsHome) matchState.stats.hFouls++;
            else matchState.stats.aFouls++;

            let foulPlayerName = 'un jugador';
            let foulPlayerId = null;
            if (foulTeamIsUser && xi.length) {
                const player = xi[Math.floor(Math.random() * xi.length)];
                foulPlayerName = player.name;
                foulPlayerId = player.id;
            } else if (aiPlayers.length) {
                foulPlayerName = aiPlayers[Math.floor(Math.random() * aiPlayers.length)].name;
            }
            if (!eventText) eventText = `Falta de ${foulPlayerName} en la disputa del balón.`;
            recordLocalMatchEvent('⚠️', `Falta de ${foulPlayerName}`, foulSide);

            if (Math.random() < 0.018) {
                if (foulPlayerId !== null) {
                    const injuredPlayer = state.roster.find(player => player.id === foulPlayerId);
                    if (injuredPlayer) injuredPlayer.injuryMatches = Math.max(injuredPlayer.injuryMatches || 0, 1 + Math.floor(Math.random() * 2));
                    matchState.sanctioned.add(foulPlayerId);
                }
                const injuryText = `🤕 Lesión — ${foulPlayerName} necesita atención médica`;
                recordLocalMatchEvent('🤕', injuryText, foulSide, 'ATENCIÓN MÉDICA EN EL CAMPO', 'card');
                if (!eventText || foulPlayerId !== null) eventText = injuryText;
            }
        }

        // Las tarjetas aparecen ocasionalmente, con mayor sentido al producirse una falta.
        if (Math.random() < (foulOccurred ? 0.08 : 0.01) && (!eventText || foulOccurred)) {
            const cardSide = Math.random() < 0.5 ? 'home' : 'away';
            let sancionado = "Jugador";
            let isMiJugador = false;
            let pId = null;

            if ((cardSide === 'home' && matchState.isHome) || (cardSide === 'away' && !matchState.isHome)) {
                if (xi.length > 0) {
                    const pj = xi[Math.floor(Math.random() * xi.length)];
                    sancionado = pj.name; pId = pj.id; isMiJugador = true;
                }
            } else {
                if (aiPlayers.length > 0) sancionado = aiPlayers[Math.floor(Math.random() * aiPlayers.length)].name;
            }

            const keyCard = `${cardSide}_${sancionado}`;
            if (!matchState.playersCards) matchState.playersCards = {};

            if (matchState.playersCards[keyCard] === 'yellow') {
                matchState.playersCards[keyCard] = 'red';
                eventText = `<span class="text-red-500 font-bold">¡ROJA DIRECTA! Expulsión por doble amarilla de ${sancionado}.</span>`;
                recordLocalMatchEvent('🟥', `Roja — ${sancionado}`, cardSide, `TARJETA ROJA — ${sancionado}`, 'card');
                if (isMiJugador && state.roster) {
                    const p = state.roster.find(x => x.id === pId);
                    if (p) { p.suspension = 2; matchState.sanctioned.add(p.id); addEmail('Comité Competición', 'Sanción', `Tu jugador ${p.name} ha sido sancionado con 2 partidos.`); }
                }
            } else {
                matchState.playersCards[keyCard] = 'yellow';
                eventText = `Tarjeta Amarilla para ${sancionado} por reiteración de faltas.`;
                recordLocalMatchEvent('🟨', `Amarilla — ${sancionado}`, cardSide, `TARJETA AMARILLA — ${sancionado}`, 'card');
                if (isMiJugador && state.roster) {
                    const p = state.roster.find(x => x.id === pId);
                    if (p) {
                        p.yellowCards = (p.yellowCards || 0) + 1;
                        if (p.yellowCards >= 5) { matchState.yellowBans.add(p.id); p.yellowCards = 0; }
                    }
                }
            }
        }

        // Textos aleatorios relleno de partido (narrativa)
        if (!eventText && Math.random() < 0.15) {
            eventText = commentary[Math.floor(Math.random() * commentary.length)];
        }

        if (eventText) {
            const safeText = eventText.includes('<span') ? eventText : escapeHTML(eventText);
            logDiv.innerHTML += `<div><span class="text-slate-500 font-mono text-xs">${formatMatchMinute(matchState.min)}</span> <span class="text-white">${safeText}</span></div>`;
            logDiv.scrollTop = logDiv.scrollHeight;
        }

        // Update score and stats
        document.getElementById('sim-home-score').textContent = matchState.isHome ? matchState.mG : matchState.oG;
        document.getElementById('sim-away-score').textContent = matchState.isHome ? matchState.oG : matchState.mG;
        if (scoredThisMinute) animateMatchScore();
        updateMatchStatsUI();
        renderMatchEvents('home');

    }, Math.max(16, (simSpeedMs / 3) / (matchState.playbackRate || 1)));
}

window.matchTalk = function (type) {
    // Prevent selecting more than one talk option per match
    if (matchState.talkDone) return;
    matchState.talkDone = true;

    const logDiv = document.getElementById('match-narrative');
    if (type === 'animar') {
        matchState.talkMod = 0.01;
        logDiv.innerHTML += `<div class="text-blue-400 mt-2 text-xs italic">El equipo sale motivado para la 2ª parte.</div>`;
        matchState.events.push({ min: 45, icon: '📣', text: 'Charla motivacional', side: matchState.isHome ? 'home' : 'away' });
    } else {
        if (Math.random() < 0.6) {
            matchState.talkMod = 0.02;
            logDiv.innerHTML += `<div class="text-green-400 mt-2 text-xs italic">Los jugadores reaccionan bien a la bronca.</div>`;
        } else {
            matchState.talkMod = -0.01;
            logDiv.innerHTML += `<div class="text-red-400 mt-2 text-xs italic">La plantilla se pone nerviosa tras los gritos.</div>`;
        }
        matchState.events.push({ min: 45, icon: '😤', text: 'Bronca al equipo', side: matchState.isHome ? 'home' : 'away' });
    }
    logDiv.scrollTop = logDiv.scrollHeight;

    // AI opponent also does a halftime talk
    const oppTalkRand = Math.random();
    const oppSide = matchState.isHome ? 'away' : 'home';
    if (oppTalkRand < 0.5) {
        matchState.events.push({ min: 45, icon: '📣', text: 'Charla motivacional (rival)', side: oppSide });
        logDiv.innerHTML += `<div class="text-orange-400 mt-1 text-xs italic">El técnico rival motiva a su equipo.</div>`;
    } else {
        matchState.events.push({ min: 45, icon: '😤', text: 'Bronca al equipo (rival)', side: oppSide });
        logDiv.innerHTML += `<div class="text-orange-400 mt-1 text-xs italic">El técnico rival reprende a sus jugadores.</div>`;
        matchState.oppProb += (Math.random() < 0.6 ? 0.01 : -0.005);
    }
    logDiv.scrollTop = logDiv.scrollHeight;
    renderMatchEvents('home');

    // Disable both talk buttons permanently for this match
    const btnM = document.getElementById('btn-talk-motivar');
    const btnB = document.getElementById('btn-talk-bronca');
    [btnM, btnB].forEach(btn => {
        if (!btn) return;
        btn.disabled = true;
        btn.classList.add('fm-dugout-btn-disabled');
        btn.onclick = null;
    });

    // Dugout update
    const dugNarr = document.getElementById('fm-dugout-narrative');
    if (dugNarr) dugNarr.innerHTML = '<div class="text-green-400 text-[12px]">Charla completada. Pulsa "JUGAR 2ª PARTE" para continuar.</div>';
}

window.goToTacticsFromMatch = function () {
    document.getElementById('match-modal').classList.add('hidden');
    document.getElementById('app-layout').classList.remove('hidden');
    setNowPlayingVisibility();
    switchTab('tactics');

    const topBtn = document.getElementById('top-continue-btn');
    topBtn.innerHTML = 'VOLVER AL PARTIDO ⏱';
    topBtn.className = "btn-continue shadow-lg bg-yellow-600";
    topBtn.onclick = returnToMatch;
}

window.returnToMatch = function () {
    document.getElementById('app-layout').classList.add('hidden');
    document.getElementById('match-modal').classList.remove('hidden');
    setNowPlayingVisibility();

    const topBtn = document.getElementById('top-continue-btn');
    topBtn.innerHTML = 'CONTINUAR ⏭';
    topBtn.className = "btn-continue shadow-lg";
    topBtn.onclick = startMatch;
}

window.resumeMatch = function () {
    document.getElementById('match-halftime').classList.add('hidden');
    matchState.paused = false;
    setMatchPhase('second');

    const newOvr = getTeamOvr();
    matchState.myProb = Math.max(0.005, 0.08 + ((newOvr - currentOpponent.ovr) * 0.003));

    const logDiv = document.getElementById('match-narrative');
    logDiv.innerHTML += `<div class="mt-4"><strong class="text-white">45': Arranca la segunda mitad.</strong></div>`;
    logDiv.scrollTop = logDiv.scrollHeight;

    // Dugout update
    const dugNarr = document.getElementById('fm-dugout-narrative');
    if (dugNarr) dugNarr.innerHTML = '<div class="text-blue-400 text-[12px]">Segunda parte en juego...</div>';

    // Re-render formations in case of lineup changes
    const xi = getStartingXI();
    const myPlayers = xi.map(p => ({ name: p.name, pos: p.pos, ovr: getPlayerOVR(p), img: p.img || '' }));
    const hTeamBadge = matchState.isHome ? state.team : currentOpponent.badge;
    const aTeamBadge = matchState.isHome ? currentOpponent.badge : state.team;
    if (matchState.isHome) {
        renderFormationPanel('fm-formation-home', myPlayers, hTeamBadge.c1 || '#2563eb');
    } else {
        renderFormationPanel('fm-formation-away', myPlayers, aTeamBadge.c1 || '#dc2626');
    }

    // Restart pitch animation
    animatePitchTokens();

    runMatchLoop(90);
}

function finishMatch(mG, oG) {
    stopPitchAnimation();
    if (matchState.interval) clearInterval(matchState.interval);
    matchState.interval = null;
    matchState.paused = false;
    setMatchPhase('final');
    document.getElementById('match-post').classList.remove('hidden');

    const logDiv = document.getElementById('match-narrative');
    logDiv.innerHTML += `<div class="mt-4 text-white font-bold uppercase border-t border-[var(--ui-line)] pt-2">${formatMatchMinute(matchState.min)} — Final del partido.</div>`;

    // Dugout update
    const dugNarr = document.getElementById('fm-dugout-narrative');
    if (dugNarr) dugNarr.innerHTML = '<div class="text-amber-400 text-[12px] font-bold">Partido finalizado.</div>';
    logDiv.scrollTop = logDiv.scrollHeight;

    let ptsEarned = 0; let coins = 0; let rep = 0;

    if (mG > oG) { ptsEarned = 3; coins = 5000000; rep = 150; state.stats.wins++; }
    else if (mG === oG) { ptsEarned = 1; coins = 1500000; rep = 50; state.stats.draws++; }
    else { ptsEarned = 0; coins = 500000; rep = -10; state.stats.losses++; }

    state.stats.goals += mG;

    // Resolver todos los partidos de la jornada
    let results = [];
    state.nextFixtures.forEach(fix => {
        let hG = 0, aG = 0;
        if (fix.isUserMatch) {
            hG = matchState.isHome ? mG : oG;
            aG = matchState.isHome ? oG : mG;
        } else {
            let p = 0.5 + ((fix.homeOvr - fix.awayOvr) * 0.02);
            hG = Math.random() < p ? Math.floor(Math.random() * 4) : Math.floor(Math.random() * 2);
            aG = Math.random() > p ? Math.floor(Math.random() * 4) : Math.floor(Math.random() * 2);
        }

        results.push({ home: fix.home, away: fix.away, hG, aG });
        updateTeamStats(state.league.find(t => t.name === fix.home), hG, aG);
        updateTeamStats(state.league.find(t => t.name === fix.away), aG, hG);
    });

    state.history[state.stats.matchday.toString()] = results;

    // Evaluar Apuestas
    if (!state.betHistory) state.betHistory = [];
    let betResults = [];
    state.activeBets.forEach(b => {
        const actual = results.find(r => r.home === b.home && r.away === b.away);
        if (actual) {
            let actualWinner = actual.hG > actual.aG ? 'h' : (actual.aG > actual.hG ? 'a' : 'd');
            let predictedWinner = b.hG > b.aG ? 'h' : (b.aG > b.hG ? 'a' : 'd');
            let betRecord = { ...b, realHG: actual.hG, realAG: actual.aG };

            if (actual.hG === b.hG && actual.aG === b.aG) {
                let winAmt = b.amount * 2;
                if (b.currency === 'coins') state.economy.coins += winAmt; else state.economy.premium += winAmt;
                betResults.push(`Acierto EXACTO (${b.home}): +${winAmt}`);
                betRecord.result = 'exact'; betRecord.winnings = winAmt;
            } else if (actualWinner === predictedWinner) {
                let winAmt = Math.floor(b.amount * 1.5);
                if (b.currency === 'coins') state.economy.coins += winAmt; else state.economy.premium += winAmt;
                betResults.push(`Acierto GANADOR (${b.home}): +${winAmt}`);
                betRecord.result = 'winner'; betRecord.winnings = winAmt;
            } else {
                betResults.push(`Fallo (${b.home}): -${b.amount}`);
                betRecord.result = 'fail'; betRecord.winnings = 0;
            }
            state.betHistory.push(betRecord);
        }
    });
    // Keep last 20 bet results
    if (state.betHistory.length > 20) state.betHistory = state.betHistory.slice(-20);

    if (betResults.length > 0) addEmail('Apuestas Deportivas', 'Boleto de Jornada', betResults.join(' | '));
    state.activeBets = [];

    state.playedTeams.push(currentOpponent.name);
    state.stats.matches++;
    state.stats.matchday++;
    state.economy.coins += coins;
    state.stats.rep = Math.max(0, state.stats.rep + rep);

    state.flags.canTrain = true;
    state.flags.canTalk = true;
    state.flags.quickTrainDone = false;

    // --- Condición Física y Lesiones Post-Partido (Local) ---
    state.lineup.forEach(id => {
        if (!id) return;
        const p = state.roster.find(x => x.id === id);
        if (p) p.con = Math.max(30, p.con - 15);
    });
    // Reducir suspensiones e injurias de jugadores
    if (state.roster) {
        state.roster.forEach(p => {
            p.con = Math.round(p.con);
            if (matchState.yellowBans.has(p.id)) p.suspension = Math.max(p.suspension || 0, 1);
            else if (p.suspension > 0 && !matchState.sanctioned.has(p.id)) p.suspension--;
            if (p.injuryMatches > 0 && !matchState.sanctioned.has(p.id)) {
                p.injuryMatches--;
                if (p.injuryMatches <= 0) p.con = 80;
            }
        });
    }

    generateFixtures(state); // Crear siguiente jornada (Para verla en apuestas y demás)
    saveState();

    document.getElementById('match-coins').textContent = `+€${(coins / 1000000).toFixed(1)}M`;
    document.getElementById('match-pts').innerHTML = `+${ptsEarned} PTS<br><span class="text-[12px] ${rep > 0 ? 'text-blue-400' : 'text-red-400'}">REP: ${rep > 0 ? '+' : ''}${rep}</span>`;
}

window.endMatchAndReturn = function () {
    localMatchActive = false;
    if (matchState.interval) clearInterval(matchState.interval);
    if (matchState.pitchInterval) clearInterval(matchState.pitchInterval);
    document.getElementById('match-modal').classList.add('hidden');
    document.getElementById('app-layout').classList.remove('hidden');
    setNowPlayingVisibility();

    if (state.stats.matchday > 38) {
        endSeason();
    } else {
        switchTab('league');
    }
}

/* =========================================================================
   FIN DE TEMPORADA Y TROFEOS
   ========================================================================= */
function endSeason() {
    document.getElementById('modal-season-end').classList.remove('hidden');

    const sorted = [...state.league].sort((a, b) => {
        if (b.pts !== a.pts) return b.pts - a.pts;
        return (b.gf - b.ga) - (a.gf - a.ga);
    });

    const userPos = sorted.findIndex(t => t.isUser) + 1;
    const firstTime = !state.flags.seasonClosed; // Esta ventana se puede abrir varias veces
    state.flags.seasonClosed = true;

    if (userPos === 1) {
        document.getElementById('season-trophy').classList.remove('hidden');
        document.getElementById('season-no-trophy').classList.add('hidden');
        if (firstTime) state.stats.trophies++;
        if (firstTime) addEmail('Directiva', '¡CAMPEONES DE LIGA!', 'El club hace historia ganando LaLiga Tussi.');
    } else {
        document.getElementById('season-trophy').classList.add('hidden');
        document.getElementById('season-no-trophy').classList.remove('hidden');
        document.getElementById('season-pos').textContent = userPos + "º";
        if (firstTime) addEmail('Directiva', 'Revisión de Temporada', `Hemos finalizado en la posición ${userPos}. Debemos mejorar.`);
    }
    saveState();
}

window.startNewSeason = function () {
    state.stats.matchday = 1;
    state.flags.seasonClosed = false;
    state.playedTeams = [];
    state.history = {};
    state.activeBets = [];

    state.league.forEach(t => {
        t.pld = 0; t.w = 0; t.d = 0; t.l = 0; t.gf = 0; t.ga = 0; t.pts = 0;
    });

    state.roster.forEach(p => { p.morale = 100; p.con = 100; });
    generateFixtures(state);

    saveState();
    document.getElementById('modal-season-end').classList.add('hidden');
    switchTab('dash');
    showAlert("¡Arranca una nueva edición de LaLiga Tussi! Dinero y plantilla se conservan.");
}

/* =========================================================================
   FUNCIONES ADICIONALES - Nuevas Features
   ========================================================================= */

// Mobile sidebar toggle
window.toggleSidebar = function () {
    const sidebar = document.getElementById('main-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (!sidebar) return;
    sidebar.classList.toggle('sidebar-open');
    if (sidebar.classList.contains('sidebar-open')) {
        overlay.classList.remove('hidden');
    } else {
        overlay.classList.add('hidden');
    }
}

// Close sidebar when clicking a nav button on mobile
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            const sidebar = document.getElementById('main-sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            if (sidebar) sidebar.classList.remove('sidebar-open');
            if (overlay) overlay.classList.add('hidden');
        }
    });
});

// Show player info modal
window.showPlayerInfo = function (id) {
    const allPlayers = [...(state.roster || []), ...PLAYERS_DB];
    const p = allPlayers.find(x => x.id === id);
    if (!p) return;

    const getStatColor = v => v >= 85 ? '#4ade80' : v >= 70 ? '#38bdf8' : v >= 55 ? '#fbbf24' : '#f87171';
    const statBar = (label, val) => `
        <div class="stat-row">
            <span class="stat-label">${label}</span>
            <div class="stat-bar-container"><div class="stat-bar-fill" style="width:${val}%; background:${getStatColor(val)};"></div></div>
            <span class="stat-value" style="color:${getStatColor(val)}">${val}</span>
        </div>`;

    const pClass = `pos-${p.pos.toLowerCase()}`;
    const content = document.getElementById('player-info-content');
    content.innerHTML = `
        <img loading="lazy" src="${p.img}" class="w-20 h-20 rounded-full border-4 border-yellow-400 mx-auto mb-3 shadow-lg">
        <h3 class="text-xl font-bold text-white mb-1">${p.name}</h3>
        <span class="pos-badge ${pClass} mb-4 inline-block">${p.pos}</span>
        <div class="text-4xl font-black text-yellow-400 mb-4 font-gaming">${getPlayerOVR(p)}</div>
        <div class="text-left px-4 space-y-1">
            ${p.pos === 'POR' ? `
                ${statBar('SAL', p.sal)}
                ${statBar('PAR', p.par)}
                ${statBar('SAQ', p.saq)}
                ${statBar('REF', p.ref)}
                ${statBar('VEL', p.vel)}
                ${statBar('POS', p.posi)}
            ` : `
                ${statBar('PAC', p.pac)}
                ${statBar('SHO', p.sho)}
                ${statBar('PAS', p.pas)}
                ${statBar('DEF', p.def)}
                ${statBar('PHY', p.phy)}
            `}
        </div>
        <div class="mt-4 grid grid-cols-2 gap-2 text-xs">
            <div class="bg-slate-800/50 p-2 rounded"><span class="text-slate-400">Condición</span><br><span class="text-white font-bold">${p.con || 100}%</span></div>
            <div class="bg-slate-800/50 p-2 rounded"><span class="text-slate-400">Moral</span><br><span class="text-white font-bold">${p.morale || 100}%</span></div>
        </div>`;
    document.getElementById('modal-player-info').classList.remove('hidden');
}

// Bet goal +/- buttons
window.adjustBetGoal = function (inputId, delta) {
    const input = document.getElementById(inputId);
    if (!input) return;
    let val = parseInt(input.value) + delta;
    if (val < 0) val = 0;
    if (val > 15) val = 15;
    input.value = val;
}

// Legal modal content
window.showLegalModal = function (type) {
    const title = document.getElementById('legal-modal-title');
    const body = document.getElementById('legal-modal-body');
    if (type === 'cookies') {
        title.textContent = 'Política de Cookies';
        body.innerHTML = `
            <p><strong>¿Qué son las cookies?</strong></p>
            <p>Las cookies son pequeños archivos de texto que se almacenan en tu navegador cuando visitas un sitio web.</p>
            <p><strong>Qué guardamos en tu navegador:</strong></p>
            <ul class="list-disc ml-5 space-y-1">
                <li><strong>Sesión:</strong> Firebase guarda los datos necesarios para mantener tu sesión iniciada.</li>
                <li><strong>Preferencias:</strong> que has aceptado este aviso, la última pestaña abierta, la canción que suena y el contador de suerte de los sobres.</li>
            </ul>
            <p>Usamos sobre todo el almacenamiento del navegador, que funciona de forma parecida a las cookies. No usamos cookies de publicidad ni de análisis propias.</p>
            <p><strong>Servicios externos:</strong> la web carga recursos de otros servicios (por ejemplo, Google y las webs donde están las fotos), que reciben datos técnicos como tu dirección IP. Cuando suena una canción de YouTube, se carga su reproductor, que puede guardar datos en tu navegador.</p>
            <p><strong>Control:</strong> puedes borrar estos datos desde la configuración de tu navegador. Tendrás que volver a iniciar sesión, pero tu partida seguirá guardada en tu cuenta.</p>
            <p class="text-slate-500 text-[12px] mt-4">Última actualización: Diciembre 2026</p>`;
    } else if (type === 'aviso') {
        title.textContent = 'Aviso Legal';
        body.innerHTML = `
            <p><strong>Titular:</strong> Inafuma & Beben, un proyecto de aprendizaje sobre gestión deportiva.</p>
            <p><strong>Objeto:</strong> Esta aplicación web es un simulador de gestión de club de fútbol con fines de entretenimiento. No involucra dinero real ni apuestas reales.</p>
            <p><strong>Propiedad Intelectual:</strong> El código y el diseño pertenecen al equipo de desarrollo. La música, las fotografías, los nombres de jugadores y las marcas pertenecen a sus respectivos dueños. Este proyecto no está afiliado a ellos.</p>
            <p><strong>Limitación de Responsabilidad:</strong> El uso de la aplicación se realiza bajo la exclusiva responsabilidad del usuario. No nos hacemos responsables de interrupciones del servicio o pérdida de datos.</p>
            <p><strong>Datos Personales:</strong> Guardamos en Firebase (Google) tu nombre de usuario y los datos de tu partida. Firebase gestiona la contraseña: nosotros no podemos verla. Tu nombre de mánager, tu club y tus resultados pueden verlos otros jugadores.</p>
            <p class="text-slate-500 text-[12px] mt-4">Última actualización: Diciembre 2026</p>`;
    } else if (type === 'creditos') {
        title.textContent = 'Créditos';
        const link = (url, text) => `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-sky-300 underline">${text}</a>`;
        const freeSongs = MUSIC_PLAYLIST.filter(t => t.src?.startsWith('music/Kevin MacLeod'))
            .map(t => `<li>"${t.title.replace('Kevin MacLeod - ', '')}"</li>`).join('');
        body.innerHTML = `
            <p><strong>Vídeo de la portada:</strong> ${link('https://commons.wikimedia.org/wiki/File:Samsunspor-Boluspor_ma%C3%A7%C4%B1_(23.10.22)_penalt%C4%B1_gol%C3%BC.webm', '"Samsunspor-Boluspor maçı (23.10.22) penaltı golü"')}, de 𐰇𐱅𐰚𐰤 (Wikimedia Commons), con licencia ${link('https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA 4.0')}. Se muestra en menor tamaño, sin sonido y oscurecido.</p>
            <p><strong>Música de Kevin MacLeod</strong> (${link('https://incompetech.com', 'incompetech.com')}), con licencia ${link('https://creativecommons.org/licenses/by/4.0/', 'Creative Commons: By Attribution 4.0')}:</p>
            <ul class="list-disc ml-5 space-y-1">${freeSongs}</ul>
            <p><strong>Canciones de YouTube:</strong> se escuchan con el reproductor oficial de YouTube y pertenecen a sus autores.</p>
            <ul class="list-disc ml-5 space-y-1">${MUSIC_PLAYLIST.filter(s => s.youtubeId).map(s => `<li>${link(`https://www.youtube.com/watch?v=${s.youtubeId}`, escapeHTML(s.title))}</li>`).join('')}</ul>`;
    }
    document.getElementById('modal-legal').classList.remove('hidden');
}

// League tab switching (Local / Multiplayer)
window.switchLeagueTab = function (tab) {
    document.getElementById('league-tab-local').classList.toggle('active', tab === 'local');
    document.getElementById('league-tab-multi').classList.toggle('active', tab === 'multi');
    document.getElementById('league-local-content').classList.toggle('hidden', tab !== 'local');
    document.getElementById('league-multi-content').classList.toggle('hidden', tab !== 'multi');
    if (tab === 'multi') loadMultiplayerLeaderboard();
}

// Load multiplayer leaderboard from Firestore (pvpStats only)
window.loadMultiplayerLeaderboard = function () {
    const tbody = document.getElementById('league-multi-tbody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="11" class="text-center text-slate-500 py-6 text-xs">Cargando clasificación multijugador...</td></tr>';

    db.collection('users').get().then(snap => {
        tbody.innerHTML = '';
        if (snap.empty) {
            tbody.innerHTML = '<tr><td colspan="11" class="text-center text-slate-500 py-6 text-xs">No hay jugadores registrados aún.</td></tr>';
            return;
        }
        // Build array, sort by pvpStats.pts desc, then goal difference
        const rows = [];
        snap.forEach(doc => {
            const d = doc.data();
            const p = d.pvpStats || {};
            rows.push({
                uid: doc.id,
                manager: d.team?.manager || doc.id,
                club: d.team?.name || 'Sin club',
                pj: Number(p.matches) || 0,
                w: Number(p.wins) || 0,
                e: Number(p.draws) || 0,
                l: Number(p.losses) || 0,
                gf: Number(p.gf) || 0,
                ga: Number(p.ga) || 0,
                pts: Number(p.pts) || 0
            });
        });
        rows.sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga));
        const htmlRows = rows.map((r, i) => {
            const isMe = auth.currentUser && r.uid === auth.currentUser.uid;
            const rowClass = isMe ? 'user-row' : '';
            const dg = r.gf - r.ga;
            return `
            <tr class="${rowClass}">
                <td class="text-center font-bold">${i + 1}</td>
                <td class="text-white font-bold">${escapeHTML(String(r.manager))}</td>
                <td class="text-slate-300">${escapeHTML(String(r.club))}</td>
                <td class="text-center">${r.pj}</td>
                <td class="text-center">${r.w}</td>
                <td class="text-center">${r.e}</td>
                <td class="text-center">${r.l}</td>
                <td class="text-center">${r.gf}</td>
                <td class="text-center">${r.ga}</td>
                <td class="text-center">${dg}</td>
                <td class="text-white font-bold text-sm bg-slate-800/50 text-center">${r.pts}</td>
            </tr>`;
        });
        tbody.innerHTML = htmlRows.join('');
    }).catch(() => {
        tbody.innerHTML = '<tr><td colspan="11" class="text-center text-red-400 py-6 text-xs">Error al cargar. Inténtalo de nuevo.</td></tr>';
    });
}

// Playlist de canciones
const MUSIC_PLAYLIST = [
    { src: 'music/We Are One (Ole Ola) [The Official 2014 FIFA World Cup Song] (Olodum Mix).mp3', title: 'We Are One (Ole Ola) - Pitbull ft. J.Lo' },
    { src: 'music/John Newman - Love Me Again - JohnNewmanVEVO.mp3', title: 'John Newman - Love Me Again' },
    { src: 'music/Joy Crookes - Feet Don\'t Fail Me Now (Official Video) - JoyCrookesVEVO.mp3', title: 'Joy Crookes - Feet Don\'t Fail Me Now' },
    { src: 'music/Avicii - Levels (Lyrics) - Creative Chaos.mp3', title: 'Avicii - Levels' },
    { src: 'music/Avicii - The Nights (Lyrics) my father told me - Unique Sound.mp3', title: 'Avicii - The Nights' },
    { src: 'music/Glass Animals - Heat Waves - LatinHype.mp3', title: 'Glass Animals - Heat Waves' },
    { src: 'music/Imagine Dragons - On Top Of The World (Official Music Video) - ImagineDragonsVEVO.mp3', title: 'Imagine Dragons - On Top Of The World' },
    { src: 'music/My Type - Saint Motel (Lyrics)  Pop Song - Astro.mp3', title: 'Saint Motel - My Type' },
    { src: 'music/Travis Scott - goosebumps (Official Video) ft. Kendrick Lamar - TravisScottVEVO.mp3', title: 'Travis Scott - Goosebumps ft. Kendrick Lamar' },
    { src: 'music/Warriors (ft. Imagine Dragons)  Worlds 2014 - League of Legends - League of Legends.mp3', title: 'Imagine Dragons - Warriors' },
    { src: 'music/Somos Carlos Kirk.mp3', title: 'Carlos Kirk - Somos' },
    { src: 'music/Willyrex Canta Paradise-Coldplay (mp3cut.net).mp3', title: 'Willyrex - Paradise (Coldplay)' },
    { src: 'music/Capital Cities - Safe And Sound - Hunter Seth.mp3', title: 'Capital Cities - Safe And Sound' },
    { src: 'music/CHVRCHES - WE SINK - coconut🤍.mp3', title: 'CHVRCHES - We Sink' },
    { src: 'music/FIFA 14 - Amplify Dot - Get Down  Soundtrack - Silvo & Shani.mp3', title: 'Amplify Dot - Get Down' },
    { src: 'music/Skrillex & Damian Jr. Gong Marley - Make It Bun Dem [OFFICIAL VIDEO] - Skrillex.mp3', title: 'Skrillex & Damian Marley - Make It Bun Dem' },
    { src: 'music/Worship You - Vampire Weekend.mp3', title: 'Vampire Weekend - Worship You' },
    { src: 'music/Wretch 32 - 24 Hours (Official Audio) - Wretch 32.mp3', title: 'Wretch 32 - 24 Hours' },
    { src: 'music/Axwell __ Ingrosso, Axwell, Sebastian Ingrosso - More Than You Know - AxwellIngrossoVEVO.mp3', title: 'Axwell - Ingrosso - More Than You Know' },
    { src: 'music/Kevin MacLeod - Funkorama.mp3', title: 'Kevin MacLeod - Funkorama' },
    { src: 'music/Kevin MacLeod - Enter the Party.mp3', title: 'Kevin MacLeod - Enter the Party' },
    { src: 'music/Kevin MacLeod - Shiny Tech.mp3', title: 'Kevin MacLeod - Shiny Tech' },
    { src: 'music/Kevin MacLeod - Highlight Reel.mp3', title: 'Kevin MacLeod - Highlight Reel' },
    { src: 'music/Kevin MacLeod - Dance Monster.mp3', title: 'Kevin MacLeod - Dance Monster' },
    { src: 'music/Kevin MacLeod - Long Time Coming.mp3', title: 'Kevin MacLeod - Long Time Coming' },
    // Canciones de YouTube: suenan con su reproductor oficial (no se copia ningún archivo)
    { youtubeId: 'VUIgT-E4IS0', title: 'Bulin 47 x Kevin Wai - Dame Hombro' },
    { youtubeId: 'KktT_jxfR8s', title: 'Farruko x El Alfa x Axel Rulay - Si Es Trucho Es Trucho (Remix)' }
];
let currentTrackIndex = -1;
let shuffledQueue = [];
let playedTrackHistory = [];
let playedTrackHistoryPosition = -1;

function pickRandomTrack(excludeIndex) {
    if (MUSIC_PLAYLIST.length <= 1) return 0;
    // Bag-shuffle: no se repite ninguna canción hasta que se hayan escuchado todas
    if (shuffledQueue.length === 0) {
        shuffledQueue = Array.from({ length: MUSIC_PLAYLIST.length }, (_, i) => i)
            .filter(i => i !== excludeIndex);
        // Fisher-Yates shuffle
        for (let i = shuffledQueue.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledQueue[i], shuffledQueue[j]] = [shuffledQueue[j], shuffledQueue[i]];
        }
    }
    return shuffledQueue.shift();
}

function rememberPlayedTrack(index) {
    if (playedTrackHistoryPosition >= 0 && playedTrackHistory[playedTrackHistoryPosition] === index) return;
    playedTrackHistory = playedTrackHistory.slice(0, playedTrackHistoryPosition + 1);
    playedTrackHistory.push(index);
    playedTrackHistoryPosition = playedTrackHistory.length - 1;
}

function getNextTrackIndex() {
    let index;
    if (playedTrackHistoryPosition < playedTrackHistory.length - 1) {
        index = playedTrackHistory[++playedTrackHistoryPosition];
    } else if (preloadedNextTrack) {
        index = preloadedNextTrack.index;
        preloadedNextTrack = null;
    } else {
        index = pickRandomTrack(currentTrackIndex);
    }
    while (MUSIC_PLAYLIST[index].youtubeId && !canPlayYouTube()) index = pickRandomTrack(index);
    return index;
}

// Audio control - start after cookie acceptance, persist across reloads
function getSafeAudioSrc(path) {
    try {
        return encodeURI(path).replace(/#/g, '%23');
    } catch (error) {
        return path;
    }
}

function updateNowPlaying() {
    const titleEl = document.getElementById('now-playing-title');
    const toggleIcon = document.getElementById('now-playing-toggle-icon');
    if (titleEl && currentTrackIndex >= 0 && currentTrackIndex < MUSIC_PLAYLIST.length) {
        titleEl.textContent = MUSIC_PLAYLIST[currentTrackIndex].title;
    }
    document.querySelectorAll('.music-song').forEach((b, i) => b.setAttribute('aria-pressed', String(i === currentTrackIndex)));
    if (toggleIcon) {
        if (!isMusicPlaying()) {
            toggleIcon.innerHTML = '<path d="M8 5v14l11-7z"></path>';
        } else {
            toggleIcon.innerHTML = '<rect x="6" y="5" width="4" height="14"></rect><rect x="14" y="5" width="4" height="14"></rect>';
        }
    }
}

function isInMatch() {
    const matchLocal = document.getElementById('match-modal');
    const matchPvp = document.getElementById('pvp-match-modal');
    return Boolean((matchLocal && !matchLocal.classList.contains('hidden'))
        || (matchPvp && !matchPvp.classList.contains('hidden')));
}

function setNowPlayingVisibility() {
    const bar = document.getElementById('now-playing-bar');
    if (!bar) return;
    const inMatch = isInMatch();
    bar.classList.toggle('hidden', inMatch);
    if (!inMatch) return;
    document.getElementById('music-panel').classList.add('hidden');
    // El vídeo taparía el partido: se sigue con una canción del juego
    if (isYouTubeTrack()) playTrack(getNextTrackIndex(), isMusicPlaying());
}

/* --- Canciones de YouTube dentro del carrusel --- */
const YT_STATE = { ENDED: 0, PAUSED: 2, CUED: 5 };
let youTubePlayer = null;
let youTubeState = -1;
let youTubeStarted = false; // true cuando la canción ha llegado a sonar
let youTubeChosen = false; // true si el jugador la ha elegido en la lista
let youTubeApiPromise = null;
let youTubeRequest = 0;
let youTubeStartTimer = null;
let musicVolume = 0.05;

function isYouTubeTrack() {
    return Boolean(MUSIC_PLAYLIST[currentTrackIndex]?.youtubeId);
}

// YouTube no se carga hasta que se acepta el aviso inicial, ni durante los partidos
function canPlayYouTube() {
    return Boolean(localStorage.getItem('inafuma_cookies')) && !isInMatch();
}

function isMusicPlaying() {
    // Durante los anuncios YouTube dice "sin empezar" (-1): también cuenta como sonando
    if (isYouTubeTrack()) return !Object.values(YT_STATE).includes(youTubeState);
    const audio = document.getElementById('bg-music');
    return Boolean(audio) && !audio.paused;
}

// Un solo volumen para las canciones del juego y las de YouTube
function applyMusicVolume(volume) {
    musicVolume = volume;
    const audio = document.getElementById('bg-music');
    if (audio) audio.volume = volume;
    if (youTubePlayer?.setVolume) {
        youTubePlayer.unMute();
        youTubePlayer.setVolume(Math.round(volume * 100));
    }
    document.querySelectorAll('.music-volume, #setting-music').forEach(input => { input.value = volume; });
}

function loadYouTubeApi() {
    if (!youTubeApiPromise) {
        youTubeApiPromise = new Promise((resolve, reject) => {
            window.onYouTubeIframeAPIReady = () => resolve(window.YT);
            const script = document.createElement('script');
            script.src = 'https://www.youtube.com/iframe_api';
            script.onerror = () => {
                youTubeApiPromise = null;
                script.remove();
                reject(new Error('No se ha podido cargar YouTube'));
            };
            document.head.appendChild(script);
        });
    }
    return youTubeApiPromise;
}

function stopYouTube() {
    youTubeRequest++;
    clearTimeout(youTubeStartTimer);
    if (youTubePlayer) youTubePlayer.destroy();
    youTubePlayer = null;
    youTubeState = -1;
    youTubeStarted = false;
    document.getElementById('youtube-player').classList.add('hidden');
    document.getElementById('youtube-frame').innerHTML = '';
}

async function startYouTube(track) {
    stopYouTube();
    const request = youTubeRequest;
    const skipIfCurrent = () => { if (request === youTubeRequest) skipToNextTrack(); };
    document.getElementById('youtube-player').classList.remove('hidden');
    document.getElementById('youtube-title').textContent = track.title;
    // Si el reproductor no llega a cargar, la música sigue con otra canción.
    // Una vez cargado no hay límite de tiempo: antes de la canción puede haber anuncios.
    youTubeStartTimer = setTimeout(skipIfCurrent, 12000);
    try {
        const YT = await loadYouTubeApi();
        if (request !== youTubeRequest) return;
        const holder = document.createElement('div');
        document.getElementById('youtube-frame').replaceChildren(holder);
        youTubePlayer = new YT.Player(holder, {
            host: 'https://www.youtube-nocookie.com',
            videoId: track.youtubeId,
            playerVars: { autoplay: 1, playsinline: 1, rel: 0 },
            events: {
                onReady: event => {
                    if (request !== youTubeRequest) return;
                    clearTimeout(youTubeStartTimer);
                    applyMusicVolume(musicVolume);
                    event.target.playVideo();
                },
                onStateChange: event => {
                    if (request !== youTubeRequest) return;
                    youTubeState = event.data;
                    if (youTubeState === 1) youTubeStarted = true;
                    updateNowPlaying();
                    if (youTubeState === YT_STATE.ENDED) skipToNextTrack();
                },
                // El navegador exige pulsar: si la eligió el jugador espera a que le dé a reproducir; si no, se pasa a otra
                onAutoplayBlocked: () => {
                    if (request !== youTubeRequest) return;
                    if (!youTubeChosen) return skipToNextTrack();
                    youTubeState = YT_STATE.CUED;
                    updateNowPlaying();
                },
                onError: event => {
                    console.warn(`YouTube no deja reproducir "${track.title}". Código de error: ${event.data}`);
                    skipIfCurrent();
                }
            }
        });
    } catch (error) {
        console.warn(error.message);
        skipIfCurrent();
    }
}

// Único sitio donde se cambia de canción, sea del juego o de YouTube
function playTrack(index, autoplay = true) {
    const audio = document.getElementById('bg-music');
    if (!audio) return;
    const track = MUSIC_PLAYLIST[index];
    currentTrackIndex = index;
    localStorage.setItem('inafuma_music_track', String(index));
    localStorage.setItem('inafuma_music_time', '0');
    if (track.youtubeId) {
        audio.pause();
        startYouTube(track);
    } else {
        stopYouTube();
        audio.src = getSafeAudioSrc(track.src);
        if (autoplay) audio.play().catch(() => { updateNowPlaying(); });
    }
    updateNowPlaying();
}

window.toggleMusicPanel = function () {
    document.getElementById('music-songs').innerHTML = MUSIC_PLAYLIST.map((song, i) =>
        `<button type="button" class="music-song" aria-pressed="${i === currentTrackIndex}" onclick="chooseTrack(${i})">${escapeHTML(song.title)}${song.youtubeId ? ' <span>YouTube</span>' : ''}</button>`).join('');
    document.getElementById('music-panel').classList.toggle('hidden');
}

window.chooseTrack = function (index) {
    document.getElementById('music-panel').classList.add('hidden');
    rememberPlayedTrack(index);
    youTubeChosen = true;
    playTrack(index);
}

// Si el audio del juego arranca mientras suena YouTube, se para: nunca suenan dos a la vez
function handleBgMusicPlay() {
    if (isYouTubeTrack()) document.getElementById('bg-music').pause();
    updateNowPlaying();
}

window.skipToNextTrack = function () {
    const index = getNextTrackIndex();
    rememberPlayedTrack(index);
    youTubeChosen = false;
    playTrack(index);
    preloadNextTrack();
}

window.skipToPrevTrack = function () {
    const audio = document.getElementById('bg-music');
    if (!audio) return;
    const currentTime = isYouTubeTrack() ? (youTubePlayer?.getCurrentTime?.() || 0) : audio.currentTime;
    if (currentTime > 3 || playedTrackHistoryPosition <= 0) {
        if (isYouTubeTrack()) youTubePlayer?.seekTo?.(0, true);
        else audio.currentTime = 0;
        localStorage.setItem('inafuma_music_time', '0');
        return;
    }
    playTrack(playedTrackHistory[--playedTrackHistoryPosition]);
}

window.toggleBgMusic = function () {
    const audio = document.getElementById('bg-music');
    if (!audio) return;
    if (isYouTubeTrack()) {
        if (youTubeStarted && isMusicPlaying()) youTubePlayer?.pauseVideo?.();
        else youTubePlayer?.playVideo?.();
    } else if (audio.paused) {
        audio.play().catch(() => {
            updateNowPlaying();
        });
    } else {
        audio.pause();
        updateNowPlaying();
    }
}

let bgMusicInterval = null;
window.initBgMusic = function () {
    const audio = document.getElementById('bg-music');
    if (!audio) return;
    const volume = state?.settings?.volMusic ?? musicVolume;

    // Esta función se repite al entrar en la cuenta: si ya suena YouTube, no se corta
    if (isYouTubeTrack()) {
        applyMusicVolume(volume);
        setNowPlayingVisibility();
        return;
    }

    // Pick initial random track. Al abrir la página siempre se empieza con una canción del juego:
    // el navegador no deja que YouTube suene solo.
    const savedTrack = parseInt(localStorage.getItem('inafuma_music_track') || '-1');
    if (savedTrack >= 0 && savedTrack < MUSIC_PLAYLIST.length) {
        currentTrackIndex = savedTrack;
    } else {
        currentTrackIndex = pickRandomTrack(-1);
    }
    while (isYouTubeTrack()) currentTrackIndex = pickRandomTrack(currentTrackIndex);
    if (playedTrackHistoryPosition < 0 || playedTrackHistory[playedTrackHistoryPosition] !== currentTrackIndex) {
        playedTrackHistory = [currentTrackIndex];
        playedTrackHistoryPosition = 0;
    }
    audio.src = getSafeAudioSrc(MUSIC_PLAYLIST[currentTrackIndex].src);
    localStorage.setItem('inafuma_music_track', String(currentTrackIndex));

    // Restore saved playback position
    const savedTime = parseFloat(localStorage.getItem('inafuma_music_time') || '0');
    if (savedTime > 0) audio.currentTime = savedTime;

    applyMusicVolume(volume);

    // When a song ends, pick a different random song and play it immediately
    audio.removeEventListener('ended', skipToNextTrack);
    audio.addEventListener('ended', skipToNextTrack);
    audio.removeEventListener('error', handleBgMusicError);
    audio.addEventListener('error', handleBgMusicError);
    audio.removeEventListener('play', handleBgMusicPlay);
    audio.removeEventListener('pause', updateNowPlaying);
    audio.addEventListener('play', handleBgMusicPlay);
    audio.addEventListener('pause', updateNowPlaying);

    updateNowPlaying();
    setNowPlayingVisibility();

    // Save position periodically so music resumes after reload
    if (bgMusicInterval) clearInterval(bgMusicInterval);
    bgMusicInterval = setInterval(() => {
        if (!audio.paused) {
            localStorage.setItem('inafuma_music_time', String(audio.currentTime));
            localStorage.setItem('inafuma_music_playing', 'true');
            localStorage.setItem('inafuma_music_track', String(currentTrackIndex));
        }
    }, 2000);

    const tryPlay = () => {
        audio.play().catch(() => {
            // Autoplay blocked - will start on next user interaction
            const startMusic = () => {
                if (!isYouTubeTrack()) audio.play().catch(() => { });
                updateNowPlaying();
                document.removeEventListener('click', startMusic);
                document.removeEventListener('keydown', startMusic);
                document.removeEventListener('touchstart', startMusic);
                document.removeEventListener('pointerdown', startMusic);
            };
            document.addEventListener('click', startMusic, { once: true });
            document.addEventListener('keydown', startMusic, { once: true });
            document.addEventListener('touchstart', startMusic, { once: true });
            document.addEventListener('pointerdown', startMusic, { once: true });
        });
    };

    // Auto-resume if was playing before reload, or if cookies accepted
    if (localStorage.getItem('inafuma_music_playing') === 'true' || localStorage.getItem('inafuma_cookies')) {
        tryPlay();
    }

    // Preload next track proactively
    preloadNextTrack();

    // Also preload when ~10 seconds remain in current track
    audio.addEventListener('timeupdate', function () {
        if (!preloadedNextTrack && audio.duration && audio.duration - audio.currentTime < 10) {
            preloadNextTrack();
        }
    });
}

let preloadedNextTrack = null;

function preloadNextTrack() {
    const nextIdx = pickRandomTrack(currentTrackIndex);
    if (MUSIC_PLAYLIST[nextIdx].youtubeId) {
        preloadedNextTrack = { index: nextIdx };
        return;
    }
    const preload = new Audio();
    preload.src = getSafeAudioSrc(MUSIC_PLAYLIST[nextIdx].src);
    preload.preload = 'auto';
    preloadedNextTrack = { index: nextIdx, audio: preload };
}

function handleBgMusicError() {
    const audio = document.getElementById('bg-music');
    if (!audio) return;
    console.warn('Error de reproducción de música de fondo. Saltando a la siguiente pista. Código de error:', audio.error ? audio.error.code : 'desconocido');
    skipToNextTrack();
}

/* =========================================================================
   SISTEMA DE SOBRES / PACKS DE JUGADORES
   ========================================================================= */

const PACK_CONFIG = {
    single: { sobres: 1, cardsPerSobre: 4, cost: 5000 },
    triple: { sobres: 3, cardsPerSobre: 4, cost: 15000 },
    mega: { sobres: 5, cardsPerSobre: 4, cost: 25000 }
};

// Edita estos porcentajes base; deben sumar 100. La suerte resta de Normal
// para añadir Élite y Top, y garantiza Top tras el máximo de sobres indicados.
const PACK_BASE_RATES = Object.freeze({ normal: 65, good: 27, elite: 6.5, top: 1.5 });
const PACK_PITY_STORAGE_PREFIX = 'inafuma_pack_pity_v1';
const PACK_PITY_GUARANTEE_AFTER = 20;
const PACK_PITY_ELITE_BONUS_PER_PACK = 0.5;
const PACK_PITY_TOP_BONUS_PER_PACK = 0.25;
const PACK_PULL_CATEGORIES = [
    { key: 'normal', label: 'Normal', ovrMin: 0, ovrMax: 74 },
    { key: 'good', label: 'Buena', ovrMin: 75, ovrMax: 84 },
    { key: 'elite', label: 'Élite', ovrMin: 85, ovrMax: 88 },
    { key: 'top', label: 'Top', ovrMin: 89, ovrMax: 99 }
];

if (Object.values(PACK_BASE_RATES).reduce((total, chance) => total + chance, 0) !== 100) {
    throw new Error('Las probabilidades base de sobres deben sumar exactamente 100%.');
}

function getPackPityStorageKey() {
    const userId = typeof auth !== 'undefined' && auth.currentUser ? auth.currentUser.uid : 'guest';
    return `${PACK_PITY_STORAGE_PREFIX}_${userId}`;
}

function getPackPityCount() {
    const storageKey = getPackPityStorageKey();
    const storedCount = Number.parseInt(localStorage.getItem(storageKey) || '0', 10);
    if (!Number.isInteger(storedCount) || storedCount < 0) {
        console.warn('Contador de suerte acumulada inválido; se reinicia a 0.');
        localStorage.setItem(storageKey, '0');
        return 0;
    }
    return Math.min(storedCount, PACK_PITY_GUARANTEE_AFTER);
}

function savePackPityCount(count) {
    const safeCount = Math.max(0, Math.min(PACK_PITY_GUARANTEE_AFTER, Math.floor(count)));
    localStorage.setItem(getPackPityStorageKey(), String(safeCount));
    renderPackOdds();
    return safeCount;
}

function getCurrentPackRates(pityCount = getPackPityCount()) {
    if (pityCount >= PACK_PITY_GUARANTEE_AFTER) {
        return { normal: 0, good: 0, elite: 0, top: 100 };
    }

    const elite = PACK_BASE_RATES.elite + pityCount * PACK_PITY_ELITE_BONUS_PER_PACK;
    const top = PACK_BASE_RATES.top + pityCount * PACK_PITY_TOP_BONUS_PER_PACK;
    const normal = Math.max(0, 100 - PACK_BASE_RATES.good - elite - top);
    const rates = { normal, good: PACK_BASE_RATES.good, elite, top };
    const total = Object.values(rates).reduce((sum, chance) => sum + chance, 0);

    if (total !== 100) {
        throw new Error(`Las probabilidades dinámicas suman ${total}%, no 100%.`);
    }
    return rates;
}

function getPackCategoryForPlayer(player) {
    const ovr = getBaseOVR(player);
    return PACK_PULL_CATEGORIES.find(category => ovr >= category.ovrMin && ovr <= category.ovrMax);
}

// Pack category pools are immutable after the database is assembled.
const PLAYERS_BY_PACK_CATEGORY = new Map(PACK_PULL_CATEGORIES.map(category => [
    category.key,
    PLAYERS_DB.filter(player => getPackCategoryForPlayer(player).key === category.key)
]));

function selectPackCategory(rates) {
    const roll = Math.random() * 100;
    let cumulative = 0;
    for (const category of PACK_PULL_CATEGORIES) {
        cumulative += rates[category.key];
        if (roll < cumulative) return category;
    }
    return PACK_PULL_CATEGORIES[PACK_PULL_CATEGORIES.length - 1];
}

// Jugadores retirados / inactivos (iconos)
const RETIRED_PLAYER_IDS = new Set([506, 507]); // Neymar, Luis Suarez — add more IDs as needed

function getPlayerRarity(p) {
    const ovr = getBaseOVR(p);
    if (RETIRED_PLAYER_IDS.has(p.id)) return 'icono';
    if (ovr >= 94) return 'icono';
    if (ovr >= 88) return 'diamante';
    if (ovr >= 82) return 'oro';
    if (ovr >= 76) return 'plata';
    return 'bronce';
}

function getCardRarity(ovr) {
    if (ovr < 70) return 'Fuera de rango';
    if (ovr >= 94) return 'Icono';
    if (ovr >= 88) return 'Diamante';
    if (ovr >= 82) return 'Oro';
    if (ovr >= 76) return 'Plata';
    return 'Bronce';
}

function getRarityCardImage(rarity) {
    if (rarity === 'icono') return 'images/Icono3.png';
    if (rarity === 'diamante') return 'images/Diamante3.png';
    if (rarity === 'oro') return 'images/Oro3.png';
    if (rarity === 'plata') return 'images/Plata3.png';
    if (rarity === 'bronce') return 'images/Bronce.png';
    return 'images/Bronce.png';
}

function getRarityCSSClass(rarity) {
    if (rarity === 'icono') return 'rarity-icono';
    if (rarity === 'diamante') return 'rarity-diamante';
    if (rarity === 'oro') return 'rarity-oro';
    if (rarity === 'plata') return 'rarity-plata';
    if (rarity === 'bronce') return 'rarity-bronce';
    return 'rarity-bronce';
}

function pickPlayerByRarity(category, excludeIds) {
    const categoryPlayers = PLAYERS_BY_PACK_CATEGORY.get(category.key) || [];
    let candidates = categoryPlayers.filter(player => !excludeIds.has(player.id));

    if (candidates.length === 0) {
        const allWithOvr = PLAYERS_DB.filter(player => !excludeIds.has(player.id)).map(player => ({
            player,
            ovr: getBaseOVR(player)
        }));
        if (allWithOvr.length === 0) return null;
        const getDistance = ovr => ovr < category.ovrMin
            ? category.ovrMin - ovr
            : ovr > category.ovrMax ? ovr - category.ovrMax : 0;
        const closestDistance = Math.min(...allWithOvr.map(({ ovr }) => getDistance(ovr)));
        candidates = allWithOvr
            .filter(({ ovr }) => getDistance(ovr) === closestDistance)
            .map(({ player }) => player);
    }
    if (candidates.length === 0) return null;
    return candidates[Math.floor(Math.random() * candidates.length)];
}

function generateSobreCards(count, excludeIds) {
    const cards = [];
    let pityCount = getPackPityCount();
    let topPulled = false;

    for (let i = 0; i < count; i++) {
        const category = selectPackCategory(getCurrentPackRates(pityCount));
        const player = pickPlayerByRarity(category, excludeIds);
        if (player) {
            excludeIds.add(player.id);
            const actualRarity = getPlayerRarity(player);
            if (getPackCategoryForPlayer(player).key === 'top' || actualRarity === 'icono') {
                topPulled = true;
                pityCount = 0;
                savePackPityCount(0);
            }
            cards.push({
                player: JSON.parse(JSON.stringify(player)),
                rarity: actualRarity,
                rarityImg: getRarityCardImage(actualRarity)
            });
        }
    }

    if (!topPulled) {
        savePackPityCount(pityCount + 1);
    }
    return cards;
}

function generateSobreBonus() {
    const bonuses = [];
    // 10% chance premium coins (10000)
    if (Math.random() < 0.10) {
        bonuses.push({ type: 'premium', amount: 10000 });
    }
    // 40% chance normal coins
    if (Math.random() < 0.40) {
        const amount = (Math.floor(Math.random() * 10) + 1) * 500000; // 500K to 5M
        bonuses.push({ type: 'coins', amount: amount });
    }
    return bonuses;
}

// Generate starter pack: 14 players with minimum position requirements
function generateStarterPackCards() {
    const excludeIds = new Set();
    const cards = [];

    // Minimum requirements: 1 POR, 4 DEF, 4 MED, 2 DEL = 11, plus 3 random = 14
    const requirements = [
        { pos: 'POR', count: 1 },
        { pos: 'DEF', count: 4 },
        { pos: 'MED', count: 4 },
        { pos: 'DEL', count: 2 }
    ];

    // For starter pack, use lower tier players (rep 0 or low rep)
    const starterPool = PLAYERS_DB.filter(p => p.rep <= 800).map(p => ({ ...p, ovr: getBaseOVR(p) }));

    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    // Pick required positions
    for (const req of requirements) {
        const pool = shuffle(starterPool.filter(p => p.pos === req.pos && !excludeIds.has(p.id)));
        for (let i = 0; i < req.count && i < pool.length; i++) {
            excludeIds.add(pool[i].id);
            const rarity = getPlayerRarity(pool[i]);
            cards.push({
                player: JSON.parse(JSON.stringify(pool[i])),
                rarity: rarity,
                rarityImg: getRarityCardImage(rarity)
            });
        }
    }

    // Fill remaining 3 random slots
    const remaining = 14 - cards.length;
    const leftover = shuffle(starterPool.filter(p => !excludeIds.has(p.id)));
    for (let i = 0; i < remaining && i < leftover.length; i++) {
        excludeIds.add(leftover[i].id);
        const rarity = getPlayerRarity(leftover[i]);
        cards.push({
            player: JSON.parse(JSON.stringify(leftover[i])),
            rarity: rarity,
            rarityImg: getRarityCardImage(rarity)
        });
    }

    // Shuffle the final cards so reveal order is random
    return shuffle(cards);
}

// Entrega el contenido de los sobres. Se llama ANTES de la animación y se guarda junto
// con el cobro, para que recargar la página a mitad no haga perder nada.
function grantPackContents(sobres, bonusesPerSobre) {
    sobres.flat().forEach(({ player }) => {
        if (state.roster.some(r => r.id === player.id)) return;
        state.roster.push({
            ...player,
            con: 100,
            morale: 100,
            injuryMatches: 0,
            ovr: getBaseOVR(player)
        });
    });
    bonusesPerSobre.flat().forEach(b => {
        if (b.type === 'premium') state.economy.premium += b.amount;
        else state.economy.coins += b.amount;
    });
}

/* ---- Pack Reveal State ---- */
let packRevealState = {
    allSobres: [],       // Array of arrays of card objects
    currentSobre: 0,
    revealedCount: 0,
    allBonuses: [],      // All bonuses across all sobres
    isStarterPack: false,
    onComplete: null     // Callback after all sobres revealed
};

function buildCardHTML(card, index) {
    const p = card.player;
    const ovr = getBaseOVR(p);
    const rarityClass = getRarityCSSClass(card.rarity);
    const position = p.specificPos || p.position || p.pos;
    const teamAbbr = p.teamAbbr || p.team || p.clubAbbr || '';
    const photo = p.foto || p.img || '';
    const isGoalkeeper = p.pos === 'POR';

    return `
    <div class="pack-card" data-index="${index}" data-rarity="${card.rarity}">
        <div class="pack-card-inner">
            <div class="pack-card-front"></div>
            <div class="pack-card-back ${rarityClass}">
                <img loading="lazy" src="${card.rarityImg}" class="pack-card-bg-img">
                <div class="pack-card-info-left">
                    <div class="pack-card-ovr">${ovr}</div>
                    <div class="pack-card-pos">${position}</div>
                </div>
                ${teamAbbr ? `<div class="pack-card-team">${teamAbbr}</div>` : ''}
                <div class="pack-card-photo-frame">
                    <span class="pack-card-photo-fallback" aria-hidden="true">
                        <svg viewBox="0 0 64 64" focusable="false">
                            <circle cx="32" cy="21" r="12"></circle>
                            <path d="M10 58c1-13 9-21 22-21s21 8 22 21"></path>
                        </svg>
                    </span>
                    <img loading="lazy" decoding="async" src="${photo}" alt="Foto de ${p.name}" class="pack-card-photo" onerror="this.hidden=true">
                </div>
                <div class="pack-card-name">${p.name}</div>
                <div class="pack-card-stats-fifa">
                    <div class="pack-stat-col">
                        ${isGoalkeeper ? `
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.sal}</span><span class="pack-stat-lbl">SAL</span></div>
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.par}</span><span class="pack-stat-lbl">PAR</span></div>
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.saq}</span><span class="pack-stat-lbl">SAQ</span></div>
                        ` : `
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.pac}</span><span class="pack-stat-lbl">RIT</span></div>
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.sho}</span><span class="pack-stat-lbl">TIR</span></div>
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.pas}</span><span class="pack-stat-lbl">PAS</span></div>
                        `}
                    </div>
                    <div class="pack-stat-col">
                        ${isGoalkeeper ? `
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.ref}</span><span class="pack-stat-lbl">REF</span></div>
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.vel}</span><span class="pack-stat-lbl">VEL</span></div>
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.posi}</span><span class="pack-stat-lbl">POS</span></div>
                        ` : `
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.def}</span><span class="pack-stat-lbl">DEF</span></div>
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.phy}</span><span class="pack-stat-lbl">FIS</span></div>
                        <div class="pack-stat-row"><span class="pack-stat-val">${p.reg || Math.round((p.pac + p.pas) / 2)}</span><span class="pack-stat-lbl">REG</span></div>
                        `}
                    </div>
                </div>
            </div>
        </div>
    </div>`;
}

const packRevealStage = document.getElementById('pack-reveal-stage');
if (packRevealStage) {
    packRevealStage.addEventListener('click', event => {
        const card = event.target.closest('.pack-card');
        if (card && packRevealStage.contains(card)) window.revealCard(card);
    });
}

window.revealCard = function (el) {
    if (el.classList.contains('revealed')) {
        // Already revealed — zoom in for close-up view
        zoomCard(el);
        return;
    }
    el.classList.add('revealed');
    packRevealState.revealedCount++;
    el.classList.add('card-reveal-flash');
    window.setTimeout(() => el.classList.remove('card-reveal-flash'), 700);

    const stage = document.getElementById('pack-reveal-stage');
    const totalCards = stage.querySelectorAll('.pack-card').length;

    // Check if all cards in this sobre are revealed
    if (packRevealState.revealedCount >= totalCards) {
        showSobreCompleteActions();
    }
}

function zoomCard(el) {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'pack-zoom-overlay';
    const clone = el.cloneNode(true);
    clone.classList.add('pack-zoom-card');
    clone.classList.remove('pack-card');
    clone.style.animation = 'none';
    clone.style.opacity = '1';
    clone.style.transform = 'none';
    clone.onclick = function (e) { e.stopPropagation(); };
    overlay.appendChild(clone);
    overlay.onclick = function () {
        overlay.classList.add('pack-zoom-closing');
        setTimeout(() => overlay.remove(), 250);
    };
    document.getElementById('modal-pack-reveal').appendChild(overlay);
}

function showSobreCompleteActions() {
    const actions = document.getElementById('pack-reveal-actions');
    actions.classList.remove('hidden');

    const isLastSobre = packRevealState.currentSobre >= packRevealState.allSobres.length - 1;
    const nextBtn = document.getElementById('pack-reveal-next-btn');
    const doneBtn = document.getElementById('pack-reveal-done-btn');

    if (isLastSobre) {
        nextBtn.classList.add('hidden');
        doneBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        doneBtn.classList.add('hidden');
    }

    // Show bonuses for this sobre
    const bonuses = packRevealState.allBonuses[packRevealState.currentSobre];
    if (bonuses && bonuses.length > 0) {
        const bonusEl = document.getElementById('pack-reveal-bonus');
        bonusEl.classList.remove('hidden');
        let bonusHTML = '';
        bonuses.forEach(b => {
            if (b.type === 'premium') {
                bonusHTML += `<div class="pack-bonus-premium text-xl">¡BONUS! +${b.amount.toLocaleString()} Monedas Premium ◈</div>`;
            } else {
                bonusHTML += `<div class="pack-bonus-coins text-xl">¡BONUS! +€${(b.amount / 1000000).toFixed(1)}M</div>`;
            }
        });
        document.getElementById('pack-bonus-text').innerHTML = bonusHTML;
    }
}

window.packRevealNext = function () {
    packRevealState.currentSobre++;
    packRevealState.revealedCount = 0;
    document.getElementById('pack-reveal-actions').classList.add('hidden');
    document.getElementById('pack-reveal-bonus').classList.add('hidden');
    document.getElementById('pack-reveal-stage').classList.add('hidden');
    renderCurrentSobre();
}

window.packRevealClose = function () {
    document.getElementById('modal-pack-reveal').classList.add('hidden');

    if (packRevealState.isStarterPack && packRevealState.onComplete) {
        packRevealState.onComplete();
    } else {
        updateUI();
        if (document.getElementById('tab-sobres') && document.getElementById('tab-sobres').style.display !== 'none') {
            renderSobresTab();
        }
    }
}

function renderCurrentSobre() {
    const sobre = packRevealState.allSobres[packRevealState.currentSobre];
    const stage = document.getElementById('pack-reveal-stage');
    const title = document.getElementById('pack-reveal-title');
    const subtitle = document.getElementById('pack-reveal-subtitle');
    const envelope = document.getElementById('pack-envelope');
    const rarityOrder = { bronce: 1, plata: 2, oro: 3, diamante: 4, icono: 5 };
    const bestRarity = sobre.reduce((best, card) => (
        (rarityOrder[card.rarity] || 0) > (rarityOrder[best] || 0) ? card.rarity : best
    ), 'bronce');

    if (packRevealState.allSobres.length > 1) {
        title.textContent = `Sobre ${packRevealState.currentSobre + 1} de ${packRevealState.allSobres.length}`;
    } else {
        title.textContent = packRevealState.isStarterPack ? 'Sobre Inicial del Club' : 'Abriendo Sobre';
    }
    subtitle.textContent = `${sobre.length} cartas - Desliza hacia abajo para abrir`;

    // Pre-build card HTML but keep stage hidden
    stage.innerHTML = sobre.map((card, i) => buildCardHTML(card, i)).join('');

    // Show envelope, hide cards
    stage.classList.add('hidden');
    stage.classList.remove('cards-entering');
    envelope.classList.remove('hidden', 'opening', 'tearing', 'pack-charging');
    envelope.classList.add('pack-pending');
    envelope.dataset.bestRarity = bestRarity;
    const inner = envelope.querySelector('.pack-envelope-inner');
    if (inner) { inner.style.transform = ''; inner.style.transition = ''; }
}

/* ---- Pack swipe-to-tear logic ---- */
(function () {
    let startY = 0;
    let isDragging = false;
    const SWIPE_THRESHOLD = 80;

    function getEnvelope() { return document.getElementById('pack-envelope'); }

    function onPointerDown(e) {
        const env = getEnvelope();
        if (!env || env.classList.contains('opening') || env.classList.contains('tearing') || env.classList.contains('hidden')) return;
        isDragging = true;
        env.classList.add('pack-charging');
        startY = e.touches ? e.touches[0].clientY : e.clientY;
        env.style.transition = 'none';
    }

    function onPointerMove(e) {
        if (!isDragging) return;
        const env = getEnvelope();
        if (!env) return;
        const currentY = e.touches ? e.touches[0].clientY : e.clientY;
        const delta = currentY - startY;
        if (delta > 0) {
            const progress = Math.min(delta / SWIPE_THRESHOLD, 1);
            const inner = env.querySelector('.pack-envelope-inner');
            if (inner) inner.style.transform = `translateY(${delta * 0.15}px) scale(${1 + progress * 0.04})`;
            const tearLine = env.querySelector('.pack-tear-line');
            if (tearLine) tearLine.style.borderColor = `rgba(250, 204, 21, ${0.4 + progress * 0.6})`;
        }
    }

    function onPointerUp(e) {
        if (!isDragging) return;
        isDragging = false;
        const env = getEnvelope();
        if (!env) return;
        env.classList.remove('pack-charging');
        const endY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
        const delta = endY - startY;

        const inner = env.querySelector('.pack-envelope-inner');
        if (inner) { inner.style.transform = ''; inner.style.transition = ''; }
        env.style.transition = '';

        if (delta >= SWIPE_THRESHOLD) {
            openEnvelopeNow();
        }
    }

    document.addEventListener('mousedown', (e) => { if (e.target.closest('#pack-envelope')) onPointerDown(e); });
    document.addEventListener('mousemove', onPointerMove);
    document.addEventListener('mouseup', onPointerUp);
    document.addEventListener('touchstart', (e) => { if (e.target.closest('#pack-envelope')) onPointerDown(e); }, { passive: true });
    document.addEventListener('touchmove', (e) => { onPointerMove(e); }, { passive: true });
    document.addEventListener('touchend', (e) => { onPointerUp(e); });
})();

function openEnvelopeNow() {
    const envelope = document.getElementById('pack-envelope');
    const stage = document.getElementById('pack-reveal-stage');
    const subtitle = document.getElementById('pack-reveal-subtitle');
    const flash = document.getElementById('pack-reveal-flash');

    if (!envelope || envelope.classList.contains('opening') || envelope.classList.contains('tearing')) return;

    envelope.classList.remove('pack-pending', 'pack-charging');
    envelope.classList.add('tearing');
    if (flash) {
        flash.classList.remove('active');
        void flash.offsetWidth;
        flash.classList.add('active');
        window.setTimeout(() => flash.classList.remove('active'), 750);
    }
    setTimeout(() => {
        envelope.classList.add('opening');
    }, 150);

    setTimeout(() => {
        envelope.classList.add('hidden');
        stage.classList.remove('hidden');
        stage.classList.add('cards-entering');
        subtitle.textContent = `${packRevealState.allSobres[packRevealState.currentSobre].length} cartas - Toca cada carta para revelarla`;
    }, 1000);
}

function startPackReveal(sobres, bonusesPerSobre, isStarter, onComplete) {
    packRevealState = {
        allSobres: sobres,
        currentSobre: 0,
        revealedCount: 0,
        allBonuses: bonusesPerSobre,
        isStarterPack: isStarter,
        onComplete: onComplete || null
    };

    document.getElementById('pack-reveal-actions').classList.add('hidden');
    document.getElementById('pack-reveal-bonus').classList.add('hidden');
    document.getElementById('pack-reveal-next-btn').classList.add('hidden');
    document.getElementById('pack-reveal-done-btn').classList.add('hidden');
    document.getElementById('pack-reveal-stage').classList.add('hidden');

    renderCurrentSobre();
    document.getElementById('modal-pack-reveal').classList.remove('hidden');
}

/* ---- Buy Pack from Sobres tab ---- */
window.buyPack = function (packType) {
    if (!state) return;
    const config = PACK_CONFIG[packType];
    if (!config) return;

    if (state.economy.premium < config.cost) {
        return showAlert(`No tienes suficientes monedas premium. Necesitas ◈${config.cost.toLocaleString()} y tienes ◈${state.economy.premium.toLocaleString()}.`);
    }

    // Deduct premium
    state.economy.premium -= config.cost;

    // Generate all sobres
    const excludeIds = new Set(state.roster.map(p => p.id));
    const sobres = [];
    const bonuses = [];

    for (let s = 0; s < config.sobres; s++) {
        const cards = generateSobreCards(config.cardsPerSobre, excludeIds);
        sobres.push(cards);
        bonuses.push(generateSobreBonus());
    }

    grantPackContents(sobres, bonuses);
    saveState();
    startPackReveal(sobres, bonuses, false, null);
}

/* ---- Render Sobres Tab ---- */
function renderSobresTab() {
    const premEl = document.getElementById('sobres-premium');
    const coinsEl = document.getElementById('sobres-coins');
    if (premEl) premEl.textContent = (state.economy.premium || 0).toLocaleString();
    if (coinsEl) coinsEl.textContent = `${((state.economy.coins || 0) / 1000000).toFixed(1)}M`;
    renderPackOdds();
}

function renderPackOdds() {
    const pityCount = getPackPityCount();
    const rates = getCurrentPackRates(pityCount);
    const countEl = document.getElementById('pack-pity-count');
    const messageEl = document.getElementById('pack-pity-message');

    PACK_PULL_CATEGORIES.forEach(category => {
        const chanceEl = document.getElementById(`pack-odds-${category.key}`);
        if (chanceEl) chanceEl.textContent = `${Number(rates[category.key].toFixed(2))}%`;
    });

    if (countEl) countEl.textContent = String(pityCount);
    if (messageEl) {
        messageEl.textContent = pityCount >= PACK_PITY_GUARANTEE_AFTER
            ? 'El siguiente sobre garantiza una carta Top.'
            : `Élite +${(pityCount * PACK_PITY_ELITE_BONUS_PER_PACK).toFixed(1)}% · Top +${(pityCount * PACK_PITY_TOP_BONUS_PER_PACK).toFixed(2)}% por sobre sin Top.`;
    }
}


/* =========================================================================

   SISTEMA DE AMIGOS Y 1VS1 PRIVADO

   ========================================================================= */



// --- NUEVO SISTEMA DE B�SQUEDA DE AMIGOS ---
window.searchFriends = async function () {
    if (!state || !auth.currentUser) return;
    const searchInput = document.getElementById('friend-search-input');
    const resultsContainer = document.getElementById('friend-search-results');
    const btn = document.getElementById('btn-search-friends');
    
    if (!searchInput || !resultsContainer) return;
    
    const term = searchInput.value.trim().toUpperCase();
    if (term.length !== 8) {
        return showAlert("El código de amigo debe tener exactamente 8 caracteres.");
    }
    
    if (term === auth.currentUser.uid.substring(0, 8).toUpperCase()) {
        return showAlert("No puedes añadirte a ti mismo.");
    }

    const originalText = btn.innerHTML;
    btn.innerHTML = '<span class="animate-pulse">BUSCANDO...</span>';
    btn.disabled = true;
    resultsContainer.innerHTML = '<div class="text-[12px] text-slate-400 text-center italic py-2">Buscando mánager...</div>';
    resultsContainer.classList.remove('hidden');

    try {
        const snapshot = await db.collection('users').get();
        let targetUser = null;
        
        snapshot.forEach(doc => {
            if (doc.id.substring(0, 8).toUpperCase() === term) {
                const data = doc.data();
                if (data && data.auth && data.auth.user) {
                    targetUser = { id: doc.id, username: String(data.auth.user) };
                }
            }
        });

        if (!targetUser) {
            resultsContainer.innerHTML = '<div class="text-[12px] text-red-400 p-2 text-center">Código no encontrado. Revisa si está bien escrito.</div>';
        } else {
            const isFriend = (state.friends || []).some(f => f.uid === targetUser.id);
            if (isFriend) {
                resultsContainer.innerHTML = `<div class="text-[12px] text-green-400 p-2 text-center">Ya eres amigo de ${escapeHTML(targetUser.username)}.</div>`;
            } else {
                await sendFriendRequest(targetUser.id, targetUser.username);
                resultsContainer.innerHTML = `<div class="text-[12px] text-blue-400 p-2 text-center">¡Solicitud enviada a ${escapeHTML(targetUser.username)}!</div>`;
                searchInput.value = '';
            }
        }
    } catch (e) {
        console.error(e);
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
};

const _searchFriends_OLD = async function () {

    try {
        // Obtenemos todos los usuarios (en apps enormes de producci�n esto ser�a una Cloud Function o Algolia, pero aqu� es suficiente)
        const snapshot = await db.collection('users').get();
        if (snapshot.empty) {
            resultsContainer.innerHTML = '<div class="text-[12px] text-red-400 p-2 text-center">No hay usuarios registrados.</div>';
            return;
        }

        let matches = [];
        snapshot.forEach(doc => {
            if (doc.id === auth.currentUser.uid) return; // No nosotros mismos
            const data = doc.data();
            if (data && data.auth && data.auth.user) {
                if (data.auth.user.toLowerCase().includes(searchName)) {
                    matches.push({ id: doc.id, username: data.auth.user, myFriendsRow: data.friends || [], myReqRow: data.friendRequests || [] });
                }
            }
        });

        if (matches.length === 0) {
            resultsContainer.innerHTML = '<div class="text-[12px] text-slate-400 p-2 text-center">No se encontr� a nadie con ese nombre.</div>';
        } else {
            // Render results
            // Solo mostramos hasta 5 para no saturar la UI
            matches.slice(0, 5).forEach(targetUser => {
                const isFriend = targetUser.myFriendsRow.some(f => f.uid === auth.currentUser.uid);
                const hasSentReq = targetUser.myReqRow.some(r => r.uid === auth.currentUser.uid);
                
                let actionBtnHTML = '';
                if (isFriend) {
                    actionBtnHTML = '<span class="text-[12px] text-green-400 font-bold tracking-widest">AMIGOS</span>';
                } else if (hasSentReq) {
                    actionBtnHTML = '<span class="text-[12px] text-yellow-500 font-bold tracking-widest">PENDIENTE</span>';
                } else {
                    actionBtnHTML = `<button onclick="sendFriendRequest('${targetUser.id}', '${targetUser.username}')" class="bg-blue-600 hover:bg-blue-500 text-white text-[12px] px-2 py-1 rounded tracking-widest shadow-md transition">A�ADIR</button>`;
                }

                resultsContainer.innerHTML += `
                    <div class="flex items-center justify-between p-2 rounded bg-[var(--ui-card)] border border-[var(--ui-line)] shadow hover:border-blue-500/50 transition">
                        <div class="flex items-center gap-2 overflow-hidden">
                            <div class="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[12px] uppercase font-bold text-slate-400">${targetUser.username.substring(0,2)}</div>
                            <span class="text-[13px] font-bold text-white truncate">${targetUser.username}</span>
                        </div>
                        <div id="req-action-${targetUser.id}">
                            ${actionBtnHTML}
                        </div>
                    </div>
                `;
            });
            if (matches.length > 5) {
                resultsContainer.innerHTML += `<div class="text-[12px] text-slate-500 text-center italic pt-1">+ ${matches.length - 5} resultados m�s ocultos. S� m�s espec�fico.</div>`;
            }
        }
    } catch (err) {
        console.error("Error buscando usuarios:", err);
        resultsContainer.innerHTML = '<div class="text-[12px] text-red-500 p-2 text-center">Error de conexi�n.</div>';
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
};

window.sendFriendRequest = async function (targetId, targetUsername) {
    if (!state || !auth.currentUser) return;
    
    const actionContainer = document.getElementById(`req-action-${targetId}`);
    if (actionContainer) {
        actionContainer.innerHTML = '<span class="text-[12px] text-yellow-500 font-bold tracking-widest animate-pulse">ENVIANDO...</span>';
    }

    try {
        const newReq = { uid: auth.currentUser.uid, username: state.auth.user, timestamp: Date.now() };
        await db.collection('users').doc(targetId).update({
            friendRequests: firebase.firestore.FieldValue.arrayUnion(newReq)
        });
        
        showAlert(`Solicitud de amistad enviada a ${targetUsername}.`);
        if (actionContainer) actionContainer.innerHTML = '<span class="text-[12px] text-yellow-500 font-bold tracking-widest">PENDIENTE</span>';
    } catch (err) {
        console.error("Error enviando solicitud:", err);
        showAlert("Error al enviar solicitud.");
        if (actionContainer) actionContainer.innerHTML = '<span class="text-[12px] text-red-500 font-bold">ERROR</span>';
    }
}

// Permitir borrar amigos (se borran mutuamente)
window.removeFriend = function (friendUid, friendUsername) {
    showConfirm(`¿Seguro que quieres eliminar a ${friendUsername} de tu lista de amigos?`, () => deleteFriend(friendUid, friendUsername));
}

async function deleteFriend(friendUid, friendUsername) {
    try {
        // Removerlo de nuestra lista local
        const removed = state.friends.filter(f => f.uid === friendUid);
        state.friends = state.friends.filter(f => f.uid !== friendUid);
        if (removed.length > 0) {
            await db.collection('users').doc(auth.currentUser.uid).update({
                friends: firebase.firestore.FieldValue.arrayRemove(...removed)
            });
        }
        
        // Removernos de su lista
        const targetDoc = await db.collection('users').doc(friendUid).get();
        if (targetDoc.exists) {
            const tData = targetDoc.data();
            if (tData.friends) {
                for (const entry of tData.friends.filter(f => f.uid === auth.currentUser.uid)) {
                    await db.collection('users').doc(friendUid).update({
                        friends: firebase.firestore.FieldValue.arrayRemove(entry)
                    });
                }
            }
        }
        
        showAlert(`${friendUsername} eliminado de amigos.`);
        renderFriendsTab();
    } catch (err) {
        console.error("Error eliminando amigo:", err);
        showAlert("Hubo un error al eliminar al amigo.");
    }
}

window.acceptFriendRequest = async function (reqUid, reqUsername) {
    if (!state || !auth.currentUser) return;
    try {
        state.friendRequests = state.friendRequests || [];
        state.friends = state.friends || [];
        
        const handled = state.friendRequests.filter(r => r.uid === reqUid);
        state.friendRequests = state.friendRequests.filter(r => r.uid !== reqUid);
        const changes = {};
        if (handled.length > 0) changes.friendRequests = firebase.firestore.FieldValue.arrayRemove(...handled);

        // Evitar duplicados
        if (!state.friends.some(f => f.uid === reqUid)) {
            const myNewFriend = { uid: reqUid, username: reqUsername, addedAt: Date.now() };
            state.friends.push(myNewFriend);
            changes.friends = firebase.firestore.FieldValue.arrayUnion(myNewFriend);
        }
        if (Object.keys(changes).length > 0) {
            await db.collection('users').doc(auth.currentUser.uid).update(changes);
        }

        const theirNewFriend = { uid: auth.currentUser.uid, username: state.auth.user, addedAt: Date.now() };
        await db.collection('users').doc(reqUid).update({
            friends: firebase.firestore.FieldValue.arrayUnion(theirNewFriend)
        });

        showAlert(`Has aceptado a ${reqUsername} como amigo.`);
        renderFriendsTab();
    } catch (err) {
        console.error("Error aceptando:", err);
        showAlert("Error aceptando amigo.");
    }
}



window.rejectFriendRequest = async function (reqUid) {
    if (!state || !auth.currentUser) return;
    const handled = state.friendRequests.filter(r => r.uid === reqUid);
    if (handled.length === 0) return;
    state.friendRequests = state.friendRequests.filter(r => r.uid !== reqUid);
    try {
        await db.collection('users').doc(auth.currentUser.uid).update({
            friendRequests: firebase.firestore.FieldValue.arrayRemove(...handled)
        });
        renderFriendsTab();
    } catch (err) {
        console.error("Error denegando:", err);
        showAlert("No se ha podido rechazar la solicitud.");
    }
}

function renderFriendsTab() {
    if (!state) return;
    const countsEl = document.getElementById('friend-requests-count');
    const friendsCountEl = document.getElementById('friends-count');
    if (countsEl) countsEl.textContent = state.friendRequests ? state.friendRequests.length : 0;
    if (friendsCountEl) friendsCountEl.textContent = state.friends ? state.friends.length : 0;

    // ----- PETICIONES PENDIENTES -----
    const reqList = document.getElementById('friend-requests-list');
    
    if (reqList) {
        reqList.innerHTML = '';
        if (!state.friendRequests || state.friendRequests.length === 0) {
            reqList.innerHTML = '<div class="text-[12px] text-slate-500 italic text-center mt-4">No tienes solicitudes pendientes.</div>';
        } else {
            state.friendRequests.forEach(req => {
                const div = document.createElement('div');
                div.className = 'flex items-center justify-between p-3 rounded-xl bg-[var(--ui-card)] border border-[var(--ui-line)] hover:border-[var(--ui-line)] transition shadow-md';
                div.innerHTML = `
                    <div class="flex items-center gap-3 overflow-hidden">
                        <div class="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-400 font-bold uppercase text-xs border border-yellow-500/50">${escapeHTML(req.username.substring(0,2))}</div>
                        <div class="flex flex-col truncate">
                            <span class="text-xs font-bold text-white truncate">${escapeHTML(req.username)}</span>
                            <span class="text-[12px] text-slate-400 truncate">Solicita tu amistad</span>
                        </div>
                    </div>
                    <div class="flex gap-2 shrink-0">
                        <button data-uid="${escapeHTML(req.uid)}" data-name="${escapeHTML(req.username)}" onclick="acceptFriendRequest(this.dataset.uid, this.dataset.name)" class="bg-green-600/20 hover:bg-green-500 text-green-400 hover:text-white border border-green-600 px-3 py-1 rounded text-[12px] font-bold tracking-widest transition" title="Aceptar"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> </button>
                        <button data-uid="${escapeHTML(req.uid)}" onclick="rejectFriendRequest(this.dataset.uid)" class="bg-red-600/20 hover:bg-red-500 text-red-400 hover:text-white border border-red-600 px-3 py-1 rounded text-[12px] font-bold tracking-widest transition" title="Rechazar"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>
                    </div>
                `;
                reqList.appendChild(div);
            });
        }
    }

    // ----- LISTA DE AMIGOS -----
    const friendList = document.getElementById('friends-list');
    
    if (friendList) {
        friendList.innerHTML = '';
        if (!state.friends || state.friends.length === 0) {
            friendList.innerHTML = '<div class="text-[13px] text-slate-500 italic text-center mt-10">Añade amigos buscando su nombre de mánager.</div>';
        } else {
            state.friends.forEach(f => {
                const div = document.createElement('div');
                div.className = 'flex items-center justify-between p-3 rounded-xl bg-[var(--ui-card)] border border-[var(--ui-line)] shadow-lg group hover:border-[var(--ui-line)] transition';
                div.innerHTML = `
                    <div class="flex items-center gap-3 overflow-hidden shrink-0">
                        <div class="relative">
                            <div class="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold text-sm uppercase border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]">${escapeHTML(f.username.substring(0,2))}</div>
                            <div class="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[var(--ui-line)] rounded-full"></div>
                        </div>
                        <div class="flex flex-col truncate w-32 md:w-48">
                            <span class="text-sm font-bold text-white truncate">${escapeHTML(f.username)}</span>
                            <span class="text-[12px] text-blue-400 font-medium tracking-widest truncate">AÑADIDO RECIENTEMENTE</span>
                        </div>
                    </div>
                    <div class="flex gap-2 shrink-0">
                        <button data-uid="${escapeHTML(f.uid)}" data-name="${escapeHTML(f.username)}" onclick="removeFriend(this.dataset.uid, this.dataset.name)" class="opacity-0 group-hover:opacity-100 btn-action py-1 px-3 text-[12px] bg-red-600 hover:bg-red-500 tracking-widest transition" title="Eliminar amigo">X</button>
                        <button data-uid="${escapeHTML(f.uid)}" onclick="inviteFriend1v1(this.dataset.uid)" class="btn-action py-1 px-4 text-[12px] tracking-widest shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] flex items-center gap-2 border border-blue-500/50"><span>⚽</span> INVITAR</button>
                    </div>
                `;
                friendList.appendChild(div);
            });
        }
    }
}

let pending1v1Invite = null; // Reto recibido que aún no hemos respondido

window.inviteFriend1v1 = function (targetUid) {
    if (!pvpSocket || !pvpSocket.connected) return showAlert("No estás conectado al servidor multiplayer.");
    if (localMatchActive) return showAlert("Termina tu partido antes de retar a un amigo.");
    const problem = getLineupProblem();
    if (problem) return showAlert(problem);
    outgoingInvite = true;
    pvpSocket.emit('invite_friend', { targetUid, senderName: state.auth.user, team: getPvpTeamPayload() });
    showAlert("Invitación enviada. Esperando respuesta del jugador...");
}

// Al empezar otro partido, el reto enviado deja de valer
function cancelOutgoingInvite() {
    if (outgoingInvite && pvpSocket) pvpSocket.emit('cancel_invite');
    outgoingInvite = false;
}

function bindInviteEvents(sock) {
    const modal = document.getElementById('modal-1v1-invite');

    sock.on('receive_invite', (data) => {
        if (localMatchActive || pvpRoomId || pvpSearchMode || pending1v1Invite || !state || !state.team) {
            return sock.emit('respond_invite', { accepted: false, busy: true, targetSocketId: data.fromSocketId });
        }
        pending1v1Invite = data;
        document.getElementById('invite-sender-name').textContent = data.senderName;
        modal.classList.remove('hidden');
    });

    sock.on('invite_cancelled', () => {
        pending1v1Invite = null;
        modal.classList.add('hidden');
    });

    sock.on('invite_response', (data) => {
        if (data.accepted) return;
        outgoingInvite = false;
        showAlert(data.message || "Invitación rechazada o fallida.");
    });
}

window.accept1v1Invite = function () {
    if (!pending1v1Invite || !pvpSocket) return;
    const problem = getLineupProblem();
    if (problem) return showAlert(problem);
    document.getElementById('modal-1v1-invite').classList.add('hidden');
    pvpSocket.emit('respond_invite', { accepted: true, targetSocketId: pending1v1Invite.fromSocketId, team: getPvpTeamPayload() });
    pending1v1Invite = null;
}

window.reject1v1Invite = function () {
    if (!pending1v1Invite || !pvpSocket) return;
    document.getElementById('modal-1v1-invite').classList.add('hidden');
    pvpSocket.emit('respond_invite', { accepted: false, targetSocketId: pending1v1Invite.fromSocketId });
    pending1v1Invite = null;
}

/* =========================================================================
   SISTEMA DE TORNEOS DE FIREBASE
   ========================================================================= */



let unsubscribeTournaments = null;

let currentTournaments = [];



const originalSwitchTabTrn = window.switchTab;

window.switchTab = function (tabId) {

    if (originalSwitchTabTrn) originalSwitchTabTrn(tabId);



    if (tabId === 'tournaments') {

        startTournamentsListener();

    
    } else {

        stopTournamentsListener();

    
    }


}



function startTournamentsListener() {

    if (unsubscribeTournaments) return;

    unsubscribeTournaments = db.collection('tournaments').onSnapshot(snap => {

        currentTournaments = [];

        snap.forEach(doc => {

            currentTournaments.push({ id: doc.id, ...doc.data()  });

        
        });

        renderTournamentsList();

    
    }, err => {
        console.error('Error al leer los torneos:', err);
        stopTournamentsListener();
        document.getElementById('tournaments-tbody').innerHTML = '<tr><td colspan="7" class="text-center py-8 text-red-400 text-xs">No se han podido cargar los torneos.</td></tr>';
    });


}



function stopTournamentsListener() {

    if (unsubscribeTournaments) {

        unsubscribeTournaments();

        unsubscribeTournaments = null;

    
    }


}



// Estados de un torneo: open -> finished -> claimed, o bien open -> cancelled.
// Las mismas condiciones se comprueban en firestore.rules.
const MAX_TOURNAMENT_PLAYERS = 64;
let tournamentBusy = false; // Evita cobrar dos veces con un doble clic

function formatTournamentMoney(amount, currency) {
    return currency === 'premium' ? `◈${amount.toLocaleString()}` : `€${formatM(amount)}`;
}

function getTournamentActions(t) {
    const uid = auth.currentUser.uid;
    const isCreator = t.creatorUid === uid;
    const joined = (t.participants || []).includes(uid);
    const button = (action, text, color) => `<button type="button" data-tournament-action="${action}" data-tournament-id="${escapeHTML(t.id)}" class="${color} px-2 py-1 rounded text-[12px] text-white font-bold transition flex-1">${text}</button>`;
    const label = (text, color) => `<div class="text-[12px] ${color} font-bold uppercase text-center border-2 rounded p-1 flex-1">${text}</div>`;
    const red = 'bg-red-600 hover:bg-red-500', green = 'bg-green-600 hover:bg-green-500', blue = 'bg-blue-600 hover:bg-blue-500';

    // Torneos creados antes de guardar entrada y bote: solo se pueden borrar
    if (!t.status) return isCreator ? button('delete', 'ELIMINAR', red) : label('Antiguo', 'text-slate-400 border-slate-500/50');

    if (t.status === 'finished' || t.status === 'claimed') {
        const result = label(`Ganador: ${escapeHTML(t.winnerName)}`, 'text-yellow-400 border-yellow-500/50');
        if (t.status === 'finished' && t.winnerUid === uid && t.prizePool > 0) return button('claim', 'COBRAR BOTE', green);
        return result + (isCreator && (t.status === 'claimed' || t.prizePool === 0) ? button('delete', 'ELIMINAR', red) : '');
    }
    if (t.status === 'cancelled') {
        if (joined) return button('leave', t.entryFee > 0 ? 'RECUPERAR ENTRADA' : 'SALIR', green);
        return label('Cancelado', 'text-slate-400 border-slate-500/50') + (isCreator && t.prizePool === 0 ? button('delete', 'ELIMINAR', red) : '');
    }
    if (isCreator) return (t.participants.length >= 2 ? button('resolve', 'ELEGIR GANADOR', green) : '') + button('delete', 'CANCELAR', red);
    if (joined) return label('Inscrito', 'text-green-400 border-green-500/50') + button('leave', 'SALIR', red);
    if (getRankIndex(state.competitive.rank) < getRankIndex(t.minRank || 'Novato')) return label('Rango bajo', 'text-red-400 border-red-500/50');
    if (t.participants.length >= MAX_TOURNAMENT_PLAYERS) return label('Completo', 'text-slate-400 border-slate-500/50');
    return button('join', 'UNIRSE', blue);
}

window.renderTournamentsList = function () {
    const tbody = document.getElementById('tournaments-tbody');
    if (!tbody || !state || !auth.currentUser) return;
    const searchEl = document.getElementById('tournaments-search-input');
    const search = normalizeSearch(searchEl ? searchEl.value : '');
    const uid = auth.currentUser.uid;

    const filtered = currentTournaments.filter(t => {
        // Un torneo cancelado solo interesa a quien tiene algo pendiente en él
        if (t.status === 'cancelled' && t.creatorUid !== uid && !t.participants.includes(uid)) return false;
        return normalizeSearch(String(t.name || '')).includes(search);
    });
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-8 text-slate-500 text-xs italic">No hay torneos disponibles</td></tr>';
        return;
    }

    tbody.innerHTML = filtered.map(t => {
        const pool = Number(t.prizePool) || 0;
        const fee = Number(t.entryFee) || 0;
        const poolClass = pool > 0 ? (t.currency === 'premium' ? 'text-yellow-400' : 'text-green-400') : 'text-slate-500';
        return `
        <tr class="hover:bg-[var(--ui-card)] transition border-b border-[var(--ui-line)]">
            <td class="pl-4 py-3 text-xs font-bold text-white uppercase tracking-widest">
                <div>${escapeHTML(t.name)}</div>
                <div class="text-[12px] text-slate-400 normal-case mt-0.5" style="letter-spacing: 0;">Formato: ${escapeHTML(t.format) || '-'} | Cambios: ${escapeHTML(t.subsLimit) || '-'} | Entrada: ${fee > 0 ? formatTournamentMoney(fee, t.currency) : 'Gratis'}</div>
            </td>
            <td class="text-center text-xs font-mono font-bold ${poolClass}">${pool > 0 ? formatTournamentMoney(pool, t.currency) : '-'}</td>
            <td class="text-center text-xs text-sky-400 font-bold">${escapeHTML(t.creatorName)}</td>
            <td class="text-center text-xs text-slate-300 font-mono">${(t.participants || []).length}</td>
            <td class="text-center text-xs text-slate-300 uppercase">${escapeHTML(t.minRank)}</td>
            <td class="text-center text-xs">${t.isPrivate || t.password ? 'Privado' : '-'}</td>
            <td class="pr-4"><div class="flex gap-1">${getTournamentActions(t)}</div></td>
        </tr>`;
    }).join('');
}

document.getElementById('tournaments-tbody').addEventListener('click', (e) => {
    const button = e.target.closest('[data-tournament-action]');
    if (!button) return;
    const t = currentTournaments.find(x => x.id === button.dataset.tournamentId);
    if (!t) return;
    const action = button.dataset.tournamentAction;
    if (action === 'join') confirmJoinTournament(t);
    else if (action === 'leave') leaveTournament(t.id);
    else if (action === 'resolve') openResolveTournamentModal(t);
    else if (action === 'claim') claimTournamentPrize(t.id);
    else if (action === 'delete') confirmDeleteTournament(t);
});

window.openCreateTournamentModal = function () {
    document.getElementById('modal-create-tournament').classList.remove('hidden');
}

// Mueve monedas y cambia el torneo a la vez: o se guarda todo o no se guarda nada.
// `change(tx, ref, torneo)` comprueba y escribe el torneo, y devuelve cuánto ganan (+) o pagan (-) las monedas.
async function runTournamentTransaction(tid, currency, change) {
    if (tournamentBusy) return false;
    tournamentBusy = true;
    try {
        const ref = db.collection('tournaments').doc(tid);
        const userRef = db.collection('users').doc(auth.currentUser.uid);
        const amount = await db.runTransaction(async tx => {
            const doc = await tx.get(ref);
            const diff = await change(tx, ref, doc.exists ? doc.data() : null);
            if (diff !== 0) tx.update(userRef, { economy: { ...state.economy, [currency]: state.economy[currency] + diff } });
            return diff;
        });
        state.economy[currency] += amount;
        saveState();
        return true;
    } catch (err) {
        if (err.userMessage) showAlert(err.userMessage);
        else {
            console.error('Error en el torneo:', err);
            showAlert('No se ha podido completar la operación. No se ha movido ninguna moneda.');
        }
        return false;
    } finally {
        tournamentBusy = false;
    }
}

function tournamentError(message) {
    return Object.assign(new Error(message), { userMessage: message });
}

// La contraseña nunca se guarda: solo su resumen, mezclado con el id del torneo
async function hashTournamentPassword(tid, password) {
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${tid}:${password}`));
    return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
}

document.getElementById('create-tournament-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!state || !auth.currentUser) return;
    const value = id => document.getElementById(id).value;
    const name = value('tournament-name').trim();
    const password = value('tournament-password').trim();
    const currency = value('tournament-currency') === 'premium' ? 'premium' : 'coins';
    const entryFee = Number(value('tournament-entry-fee') || 0);

    if (!name) return showAlert('Escribe un nombre para el torneo.');
    if (!Number.isSafeInteger(entryFee) || entryFee < 0) return showAlert('La entrada debe ser un número entero, 0 o mayor.');
    if (state.economy[currency] < entryFee) return showAlert('No tienes suficientes monedas para la entrada.');

    const uid = auth.currentUser.uid;
    const ref = db.collection('tournaments').doc();
    const hash = password ? await hashTournamentPassword(ref.id, password) : null;
    const created = await runTournamentTransaction(ref.id, currency, (tx) => {
        tx.set(ref, {
            name,
            minRank: value('tournament-min-rank'),
            format: value('tournament-format'),
            subsLimit: value('tournament-subs'),
            currency,
            entryFee,
            prizePool: entryFee,
            isPrivate: Boolean(password),
            status: 'open',
            creatorUid: uid,
            creatorName: state.auth.user,
            participants: [uid],
            players: { [uid]: state.auth.user }, // uid -> nombre
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        if (hash) tx.set(ref.collection('private').doc('password'), { hash });
        return -entryFee;
    });
    if (!created) return;
    showAlert('Torneo creado con éxito.');
    document.getElementById('modal-create-tournament').classList.add('hidden');
    document.getElementById('create-tournament-form').reset();
});

function confirmJoinTournament(t) {
    if (t.isPrivate) {
        document.getElementById('join-tournament-id').value = t.id;
        document.getElementById('join-tournament-password').value = '';
        document.getElementById('modal-join-tournament').classList.remove('hidden');
    } else if (t.entryFee > 0) {
        showConfirm(`La entrada cuesta ${formatTournamentMoney(t.entryFee, t.currency)} (monedas ficticias). ¿Quieres unirte?`, () => joinTournament(t.id));
    } else {
        joinTournament(t.id);
    }
}

window.submitJoinPrivateTournament = async function () {
    const password = document.getElementById('join-tournament-password').value.trim();
    if (!password) return showAlert('Escribe la contraseña del torneo.');
    document.getElementById('modal-join-tournament').classList.add('hidden');
    await joinTournament(document.getElementById('join-tournament-id').value, password);
}

window.joinTournament = async function (tid, password) {
    const listed = currentTournaments.find(x => x.id === tid);
    if (!state || !auth.currentUser || !listed) return;
    const uid = auth.currentUser.uid;

    // Contraseña: las reglas de Firestore rechazan el resumen si no coincide
    if (listed.isPrivate) {
        try {
            const hash = await hashTournamentPassword(tid, password || '');
            await db.collection('tournaments').doc(tid).collection('joins').doc(uid).set({ hash });
        } catch (err) {
            return showAlert(err.code === 'permission-denied' ? 'Contraseña incorrecta.' : 'No se ha podido comprobar la contraseña.');
        }
    }

    const joined = await runTournamentTransaction(tid, listed.currency, (tx, ref, t) => {
        if (!t || t.status !== 'open') throw tournamentError('Este torneo ya no está abierto.');
        if (t.participants.includes(uid)) throw tournamentError('Ya estás inscrito en este torneo.');
        if (t.participants.length >= MAX_TOURNAMENT_PLAYERS) throw tournamentError('El torneo está completo.');
        if (getRankIndex(state.competitive.rank) < getRankIndex(t.minRank)) throw tournamentError('Tu rango es demasiado bajo para este torneo.');
        if (state.economy[t.currency] < t.entryFee) throw tournamentError('No tienes suficientes monedas para la entrada.');
        tx.update(ref, {
            participants: [...t.participants, uid],
            players: { ...t.players, [uid]: state.auth.user },
            prizePool: t.prizePool + t.entryFee
        });
        return -t.entryFee;
    });
    if (joined) showAlert('Te has inscrito al torneo.');
}

// Salir devuelve la entrada. Si sale el creador, el torneo se cancela para todos.
async function leaveTournament(tid) {
    const listed = currentTournaments.find(x => x.id === tid);
    if (!listed) return;
    const uid = auth.currentUser.uid;
    const left = await runTournamentTransaction(tid, listed.currency, (tx, ref, t) => {
        if (!t || !['open', 'cancelled'].includes(t.status)) throw tournamentError('Este torneo ya ha terminado.');
        if (!t.participants.includes(uid)) throw tournamentError('Ya no estás inscrito en este torneo.');
        const players = { ...t.players };
        delete players[uid];
        tx.update(ref, {
            participants: t.participants.filter(p => p !== uid),
            players,
            prizePool: t.prizePool - t.entryFee,
            status: t.creatorUid === uid ? 'cancelled' : t.status
        });
        return t.entryFee;
    });
    if (left) showAlert(listed.entryFee > 0 ? 'Has salido del torneo y has recuperado la entrada.' : 'Has salido del torneo.');
}

function confirmDeleteTournament(t) {
    const others = t.status === 'open' && t.participants.length > 1;
    const message = others
        ? '¿Cancelar el torneo? Cada participante podrá recuperar su entrada.'
        : '¿Seguro que quieres eliminar tu torneo?';
    showConfirm(message, () => others ? leaveTournament(t.id) : deleteTournament(t.id));
}

window.deleteTournament = async function (tid) {
    const listed = currentTournaments.find(x => x.id === tid);
    if (!listed) return;
    const deleted = await runTournamentTransaction(tid, listed.currency || 'coins', (tx, ref, t) => {
        if (!t) throw tournamentError('Este torneo ya no existe.');
        const alone = t.status === 'open' && t.participants.length === 1;
        if (t.status && t.status !== 'claimed' && t.prizePool > 0 && !alone) throw tournamentError('Todavía hay monedas por devolver o cobrar en este torneo.');
        tx.delete(ref);
        return alone ? t.entryFee : 0;
    });
    if (deleted) showAlert('Torneo eliminado.');
}

function openResolveTournamentModal(t) {
    document.getElementById('resolve-tournament-id').value = t.id;
    document.getElementById('resolve-tournament-winner').innerHTML = t.participants
        .map(uid => `<option value="${escapeHTML(uid)}">${escapeHTML(t.players[uid])}</option>`).join('');
    document.getElementById('modal-resolve-tournament').classList.remove('hidden');
}

window.resolveTournament = async function () {
    const tid = document.getElementById('resolve-tournament-id').value;
    const winnerUid = document.getElementById('resolve-tournament-winner').value;
    document.getElementById('modal-resolve-tournament').classList.add('hidden');
    let winnerName = '';
    const resolved = await runTournamentTransaction(tid, 'coins', (tx, ref, t) => {
        if (!t || t.status !== 'open') throw tournamentError('Este torneo ya no está abierto.');
        if (!t.participants.includes(winnerUid)) throw tournamentError('Ese jugador ya no está en el torneo.');
        winnerName = t.players[winnerUid];
        tx.update(ref, { status: 'finished', winnerUid, winnerName });
        return 0;
    });
    if (resolved) showAlert(`${winnerName} gana el torneo. Si hay bote, lo cobrará desde la lista de torneos.`);
}

// El premio lo cobra el propio ganador: nadie puede escribir en la partida de otro
async function claimTournamentPrize(tid) {
    const listed = currentTournaments.find(x => x.id === tid);
    if (!listed) return;
    const claimed = await runTournamentTransaction(tid, listed.currency, (tx, ref, t) => {
        if (!t || t.status !== 'finished' || t.winnerUid !== auth.currentUser.uid) throw tournamentError('Este bote ya no se puede cobrar.');
        tx.update(ref, { status: 'claimed' });
        return t.prizePool;
    });
    if (claimed) showAlert(`¡Enhorabuena! Has cobrado ${formatTournamentMoney(listed.prizePool, listed.currency)} (monedas ficticias).`);
}

/* =========================================================================
   SECUENCIA DE ANIMACIÓN DE GOL (UI / CANVAS / CSS)
   ========================================================================= */
window.playGoalAnimation = function (scorerObj, assistObj, minute, isLocalTeam) {
    const overlay = document.getElementById('goal-celebration-overlay');
    const scorerEl = document.getElementById('goal-scorer-display');
    const assistEl = document.getElementById('goal-assist-display');
    const minuteEl = document.getElementById('goal-min-display');
    const avatarImg = document.getElementById('goal-scorer-avatar');
    
    if (!overlay) return;

    // Support old passing of purely strings just in case
    const scorerName = (typeof scorerObj === 'string') ? scorerObj : (scorerObj.name || 'JUGADOR');
    const assistName = (assistObj && typeof assistObj === 'string') ? assistObj : (assistObj ? assistObj.name : null);
    const scorerImgUrl = (typeof scorerObj === 'object' && scorerObj.img) ? scorerObj.img : getAvatar(scorerName);

    // Configurar info
    scorerEl.textContent = scorerName.toUpperCase();
    assistEl.textContent = assistName ? `Asistencia de ${assistName}` : 'Jugada Individual';
    minuteEl.textContent = `${minute}'`;

    if (avatarImg) {
        avatarImg.src = scorerImgUrl;
    }

    // Reset mini-pitch markers
    const p1 = document.getElementById('goal-pitch-p1');
    const p2 = document.getElementById('goal-pitch-p2');
    const ball = document.getElementById('goal-pitch-ball');
    
    if (p1 && p2 && ball) {
        p1.style.left = '20%'; p1.style.top = '60%';
        p2.style.left = '45%'; p2.style.top = '40%';
        ball.style.left = '20%'; ball.style.top = '60%';
    }

    // Mostrar overlay
    overlay.className = 'goal-celebration-overlay active'; // Reset classes
    if (isLocalTeam) {
        overlay.classList.add('theme-local');
    } else {
        overlay.classList.add('theme-away');
    }
    
    document.body.classList.add('camera-shake');
    
    // Play SFX
    if (typeof playSFX === 'function') playSFX('win');

    // Iniciar Confeti
    initConfetti();

    // Secuencia de animación en el mini-pitch (simulando un pase o tiro)
    if (p2 && ball) {
        setTimeout(() => {
            // Pase o movimiento
            ball.style.transition = 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
            ball.style.left = '45%';
            ball.style.top = '40%';
            setTimeout(() => {
                // Disparo potente
                ball.style.transition = 'all 0.3s cubic-bezier(0.1, 0.9, 0.2, 1)';
                ball.style.left = '95%';
                ball.style.top = '50%';
                
                setTimeout(() => {
                    // Impacto en red
                    document.body.classList.remove('camera-shake');
                    void document.body.offsetWidth; // force reflow
                    document.body.classList.add('camera-shake');
                    
                    if(document.querySelector('.goal-text-glow')) {
                        document.querySelector('.goal-text-glow').style.transform = 'scale(1.2)';
                        setTimeout(() => document.querySelector('.goal-text-glow').style.transform = 'scale(1)', 200);
                    }
                }, 300);
            }, 800);
        }, 500);
    }

    // Auto-cerrar después de 5.5s (damos un segundo extra para la animación premium)
    setTimeout(() => {
        overlay.classList.remove('active');
        document.body.classList.remove('camera-shake');
        stopConfetti();
    }, 5500);
};

let confettiColors = ['#fde047', '#38bdf8', '#4ade80', '#f87171', '#ffffff'];
let confettiParticles = [];
let confettiActive = false;

function initConfetti() {
    confettiActive = true;
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    confettiParticles = [];
    for (let i = 0; i < 150; i++) {
        confettiParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * 150,
            color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
            tilt: Math.floor(Math.random() * 10) - 10,
            tiltAngleIncremental: (Math.random() * 0.07) + 0.05,
            tiltAngle: 0
        });
    }

    function draw() {
        if (!confettiActive) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiParticles.forEach((p) => {
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
            p.tilt = Math.sin(p.tiltAngle) * 15;
            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r / 4, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 4);
            ctx.stroke();
            if (p.y > canvas.height) {
                p.x = Math.random() * canvas.width;
                p.y = -20;
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
}

function stopConfetti() {
    confettiActive = false;
}




/* =========================================================================
   RANKING GLOBAL COMPETITIVO (TOP ELO)
   ========================================================================= */
let unsubscribeCompLeaderboard = null;

window.renderCompLeaderboard = function () {
    const tbody = document.getElementById('comp-leaderboard-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '<tr><td colspan="4" class="text-center py-4 text-slate-500 italic">Cargando datos del servidor...</td></tr>';

    if (unsubscribeCompLeaderboard) unsubscribeCompLeaderboard();

    unsubscribeCompLeaderboard = db.collection('users')
        .orderBy('competitive.points', 'desc')
        .limit(50)
        .onSnapshot(snap => {
            const users = [];
            snap.forEach(doc => {
                users.push({ id: doc.id, ...doc.data() });
            });

            if (users.length === 0) {
                tbody.innerHTML = '<tr><td colspan="4" class="text-center py-4 text-slate-500 italic">Nadie ha jugado aún</td></tr>';
                return;
            }

            // Mapeo inverso de Ranks para Iconos
            const iconMap = {
                'Novato I': '🌱', 'Novato II': '☘️', 'Novato III': '🍀',
                'Bronce I': '🥉', 'Bronce II': '🥉', 'Bronce III': '🥉',
                'Plata I': '🥈', 'Plata II': '🥈', 'Plata III': '🥈',
                'Oro I': '🥇', 'Oro II': '🥇', 'Oro III': '🥇',
                'Platino I': '💎', 'Platino II': '💎', 'Platino III': '💎',
                'Diamante I': '💠', 'Diamante II': '💠', 'Diamante III': '💠',
                'Campeón I': '🏆', 'Campeón II': '🏆', 'Campeón III': '🏆',
                'Leyenda': '👑'
            };

            tbody.innerHTML = users.map((u, index) => {
                const isMe = auth.currentUser && u.id === auth.currentUser.uid;
                const rowClass = isMe ? 'bg-purple-900/40 font-bold border-l-4 border-purple-500 shadow-inner' : 'hover:bg-[var(--ui-card)] border-b border-[var(--ui-line)]';
                const nameColor = isMe ? 'text-purple-400' : 'text-slate-200';
                
                const comp = u.competitive || { points: 0, rank: 'Novato I' };
                const icon = iconMap[comp.rank] || '🌱';

                let posClass = 'text-slate-400 font-bold';
                if (index === 0) posClass = 'text-yellow-400 text-lg shadow-[0_0_10px_rgba(234,179,8,0.5)]';
                else if (index === 1) posClass = 'text-gray-300 text-lg shadow-[0_0_10px_rgba(209,213,219,0.3)]';
                else if (index === 2) posClass = 'text-amber-600 text-lg shadow-[0_0_10px_rgba(217,119,6,0.2)]';

                return `
                <tr class="transition ${rowClass}">
                    <td class="text-center py-3 font-gaming ${posClass}">${index + 1}</td>
                    <td class="text-left pl-2 ${nameColor} tracking-widest text-[12px] uppercase">${u.auth ? u.auth.user : 'Desconocido'}</td>
                    <td class="text-center text-sm" title="${comp.rank}">${icon}</td>
                    <td class="text-right pr-2 text-yellow-400 font-mono font-bold">${comp.points}</td>
                </tr>
                `;
            }).join('');
        }, err => {
            console.error("Error Global Ranking:", err);
            tbody.innerHTML = '<tr><td colspan="4" class="text-center py-4 text-red-500 italic">Error de conexión</td></tr>';
        });
};

if (!window._friendSubpageHooked) {
    const originalShowSubpage = window.showSubpage;
    window.showSubpage = async function (pageId) {
        if (pageId === 'friends') {
            if (auth.currentUser) {
                try {
                    const doc = await db.collection('users').doc(auth.currentUser.uid).get();
                    if (doc.exists) {
                        const data = doc.data();
                        state.friendRequests = data.friendRequests || [];
                        state.friends = data.friends || [];
                        renderFriendsTab();
                    }
                    
                    const friendCode = auth.currentUser.uid.substring(0, 8).toUpperCase();
                    const codeEl = document.getElementById('my-friend-code');
                    if (codeEl) codeEl.innerText = friendCode;
                } catch (e) {
                    console.error("Error loading friends data:", e);
                }
            }
        }
        if (originalShowSubpage) originalShowSubpage(pageId);
    };
    window._friendSubpageHooked = true;
}
/* SOURCE ORIGIN: index.html inline script (moved to the end of app.js). */

    function togglePasswordVisibility(inputId, btn) {
        var input = document.getElementById(inputId);
        if (input.type === 'password') {
            input.type = 'text';
            btn.innerHTML = '<svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path></svg>';
        } else {
            input.type = 'password';
            btn.innerHTML = '<svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>';
        }
    }
    