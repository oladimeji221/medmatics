import teamDuo from './assets/photos/team-duo.jpg'
import abeokutaVisit from './assets/photos/abeokuta-visit.jpg'
import signing from './assets/photos/signing.jpg'
import sessionWave from './assets/photos/session-wave.jpg'
import chapel from './assets/photos/chapel.jpg'
import oregunVisit from './assets/photos/oregun-visit.jpg'
import abeokutaHandover from './assets/photos/abeokuta-handover.jpg'
import donations from './assets/photos/donations.jpg'
import juvenileTeam from './assets/photos/juvenile-team.jpg'
import volunteersGroup from './assets/photos/volunteers-group.jpg'
import outreachTeam from './assets/photos/outreach-team.jpg'
import teamCelebration from './assets/photos/team-celebration.jpg'
import mentoringSession from './assets/photos/mentoring-session.jpg'
import abeokutaHandover2 from './assets/photos/abeokuta-handover-2.jpg'
import stakeholderMeeting from './assets/photos/stakeholder-meeting.jpg'

export const contact = {
  phone: '+44 7858 317108',
  tel: '+447858317108',
  whatsapp: 'https://wa.me/447858317108',
}

// Donations — bank transfer
export const bank = {
  accountName: 'Medmatics Prisons Initiative',
  accountNumber: '1017686405',
  bankName: 'Zenith Bank',
}

export const photos = {
  teamDuo, abeokutaVisit, signing, sessionWave, chapel, oregunVisit, abeokutaHandover,
  donations, juvenileTeam, volunteersGroup, outreachTeam, teamCelebration,
  mentoringSession, abeokutaHandover2, stakeholderMeeting,
}

export const pillars = [
  {
    no: '01',
    title: 'Outreach programmes',
    short: 'We go inside. Regular visits to correctional facilities, where our volunteers spend time with young people, run sessions and bring essential supplies.',
    long: 'Our volunteers visit correctional facilities in person. We sit with young people, run interactive sessions, celebrate special days with them and deliver essentials such as food, toiletries and materials the facilities need. Showing up, consistently, is the first message: you have not been forgotten.',
    points: ['In-facility visits and group sessions', 'Delivery of food, toiletries and essential supplies', 'Celebrations and special-day programmes'],
    img: mentoringSession,
  },
  {
    no: '02',
    title: 'Educational support',
    short: 'Learning that travels beyond the gate: mentoring, life-skills conversations and materials that help young people keep growing.',
    long: 'Education is one of the strongest paths to a different future. We support learning through mentoring talks, life-skills conversations and the provision of learning materials, helping young people keep building knowledge and confidence while they are in custody.',
    points: ['Mentoring and motivational talks', 'Life-skills and personal-development sessions', 'Learning materials and resources'],
    img: sessionWave,
  },
  {
    no: '03',
    title: 'Advocacy',
    short: 'Speaking up for the dignity and rights of children in custody, and working alongside the authorities responsible for their care.',
    long: 'Young people in custody are easily overlooked. We engage with correctional authorities, officials and partners to draw attention to the needs of children and young people in their care, and to promote approaches that put dignity and rehabilitation first.',
    points: ['Engagement with correctional authorities and officials', 'Raising awareness of the needs of young people in custody', 'Promoting dignity-centred, rehabilitative care'],
    img: stakeholderMeeting,
  },
  {
    no: '04',
    title: 'Community engagement',
    short: 'Bringing volunteers, families and supporters together, so that hope is not only carried in, but waiting outside.',
    long: 'Lasting change needs a community. We mobilise volunteers, partners and supporters, share what we see, and build networks that can stand with young people both during their time in a facility and as they prepare to return home.',
    points: ['Volunteer recruitment and training', 'Partnerships with organisations and individuals', 'Public awareness and community conversations'],
    img: volunteersGroup,
  },
]

export const places = [
  { name: 'Borstal Institution', place: 'Abeokuta, Ogun State', img: abeokutaVisit },
  { name: 'Special Correctional Centre for Boys', place: 'Oregun, Lagos State', img: oregunVisit },
  { name: 'Juvenile Correctional Institution', place: 'Nigeria', img: juvenileTeam },
]

export const gallery = [
  { src: abeokutaHandover, caption: 'Handing over supplies at the Borstal Institution, Abeokuta', w: 1600, h: 1067 },
  { src: teamDuo, caption: 'Our volunteers, ready for a day of outreach', w: 792, h: 1063 },
  { src: mentoringSession, caption: 'A mentoring session with young people', w: 1600, h: 1067 },
  { src: signing, caption: 'Programme day — registration and welcome', w: 1600, h: 1066 },
  { src: teamCelebration, caption: 'Celebrating with the young people we serve', w: 1200, h: 1600 },
  { src: oregunVisit, caption: 'Visit to the Special Correctional Centre for Boys, Oregun', w: 1600, h: 1067 },
  { src: donations, caption: 'Food and essentials on their way in', w: 1600, h: 1066 },
  { src: sessionWave, caption: 'Hands up — an interactive session', w: 1066, h: 1600 },
  { src: chapel, caption: 'A gathering inside one of the facilities', w: 1600, h: 1067 },
  { src: juvenileTeam, caption: 'Our team at a Juvenile Correctional Institution', w: 1214, h: 1280 },
  { src: abeokutaVisit, caption: 'Arriving at the gates in Abeokuta', w: 1600, h: 1066 },
  { src: volunteersGroup, caption: 'Volunteers after an outreach visit', w: 1600, h: 1067 },
  { src: stakeholderMeeting, caption: 'Meeting with officials to discuss the needs of young people', w: 1280, h: 718 },
  { src: outreachTeam, caption: 'The outreach team with facility staff', w: 1600, h: 1067 },
  { src: abeokutaHandover2, caption: 'Partners and staff at the Abeokuta handover', w: 1600, h: 1066 },
]
