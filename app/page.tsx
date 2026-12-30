import Image, { type StaticImageData } from 'next/image'

import { DownloadButton } from './download-button'
import { installer } from './installer'
import exportShot from './shots/export.png'
import findShot from './shots/find.png'
import keyShot from './shots/key.png'
import leadShot from './shots/lead.png'
import leadsShot from './shots/leads.png'
import tableShot from './shots/table.png'

const RESULTS = [
  ['Restaurants saved', '999'],
  ['With a phone number', '999'],
  ['With a website', '902'],
  ['With a public email', '438'],
  ['Time taken', '47 seconds'],
]

const STEPS: { title: string; text: string; image: StaticImageData; alt: string }[] = [
  {
    title: 'Say who and where',
    text: 'Type one or more kinds of business, such as dentist or roofer, and the cities you cover. The first search in a city takes about a minute, and later ones there are quicker.',
    image: findShot,
    alt: 'The Find businesses page with dentist and roofer typed in for Savannah, Georgia',
  },
  {
    title: 'Get one clean list',
    text: 'Phone numbers, websites and emails land in a single list. A business found twice is saved once, and anything you corrected by hand stays as you left it.',
    image: tableShot,
    alt: 'The list of leads, with sample businesses, phone numbers and emails',
  },
  {
    title: 'Work through the calls',
    text: 'Open a business to copy its number, write a note, set a callback or mark it interested. Mark it Do not contact and it stays out of every export.',
    image: leadShot,
    alt: 'The details of one sample business, with its contacts and status',
  },
  {
    title: 'Take it to Excel',
    text: 'Export the whole list or a filtered part of it to Excel, CSV or plain text. Leading zeros and plus signs survive in the Excel file.',
    image: exportShot,
    alt: 'The export form, with choices for contents, file type and phone format',
  },
]

const QUESTIONS: [string, React.ReactNode][] = [
  [
    'Why does Windows warn me about the file?',
    <>
      Windows shows that warning for apps without a paid signing certificate, and this one does not have one yet. Only continue if you downloaded the
      file from this page. To be sure it was not altered, compare its SHA-256 checksum with the one at the bottom of this page.
    </>,
  ],
  [
    'Where do the businesses come from?',
    <>
      From Overture Maps and OpenStreetMap, two open map databases that may be saved and exported with credit. Emails come from those listings or are
      read from the business’s own website. The app never guesses an address.
    </>,
  ],
  [
    'Will every number work?',
    <>No. Open listings can be out of date, and coverage differs from city to city. You can mark a wrong number or a closed business as you go.</>,
  ],
  [
    'Who can see my leads?',
    <>
      They are stored on your PC, in your own Windows account, and are not uploaded to us. Your searches do go to the map services, and the app visits
      business websites when it looks for emails.
    </>,
  ],
  ['Can my team share one list?', <>Not with this download. Each installation keeps its own list, which you can export and pass on.</>],
  [
    'How do I update or remove it?',
    <>
      The app checks this site for new versions and tells you when there is one. To update, close the app and run the new installer. To remove it, use Installed apps in Windows Settings. Your leads are kept both times, in{' '}
      <code>%LOCALAPPDATA%\Lead Extractor</code>. Delete that folder if you want them gone.
    </>,
  ],
  [
    'Am I allowed to call these businesses?',
    <>That depends on where you and they are. You are responsible for following calling, email and privacy laws, such as Do Not Call lists, CAN-SPAM and GDPR.</>,
  ],
]

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="bar">
        <div className="wrap top">
        <a href="#main" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" alt="" width={30} height={30} />
          Lead Extractor
        </a>
        <nav aria-label="Page">
          <a href="#how">How it works</a>
          <a href="#install">Install</a>
          <a href="#yelp">Yelp key</a>
          <a href="#questions">Questions</a>
        </nav>
        </div>
      </header>
      <div className="cover">
        <main id="main" className="wrap hero">
          <h1>The phone book for businesses you want to call</h1>
          <div className="hero-side">
            <p>
              Type a kind of business and a city. Lead Extractor builds the list: phone numbers, websites and public emails, ready to call from or export
              to Excel.
            </p>
            <DownloadButton href={installer.href} size={installer.size} version={installer.version} />
          </div>
        </main>
        <div className="wrap hero-shot">
          <Image src={leadsShot} alt="Lead Extractor showing a list of sample businesses with phone numbers" sizes="(max-width: 1240px) 100vw, 1180px" preload />
        </div>
      </div>

      <section className="wrap results">
        <div>
          <h2>One search, one city</h2>
          <p>
            In December 2026 we searched for restaurants in San Francisco with a limit of 1,000. This is what the app saved. Other cities will give more or
            fewer.
          </p>
        </div>
        <dl className="listing">
          {RESULTS.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="how" className="wrap how">
        <h2>How it works</h2>
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <div>
                <span className="number" aria-hidden>
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <div className="frame">
                <Image src={step.image} alt={step.alt} sizes="(max-width: 860px) 100vw, 700px" style={{ width: step.image.width / 2 }} />
              </div>
            </li>
          ))}
        </ol>
        <p className="fine">The businesses in these pictures are made up.</p>
      </section>

      <section id="install" className="install">
        <div className="wrap">
          <h2>Install it in three steps</h2>
          <ol className="install-steps">
            <li>
              <h3>Download the file</h3>
              <p>
                Save <b>{installer.name}</b>, then open it from your Downloads folder.
              </p>
            </li>
            <li>
              <h3>Get past the Windows warning</h3>
              <p>
                If you see “Windows protected your PC”, choose <b>More info</b>, then <b>Run anyway</b>. <a href="#questions">Why this appears</a>
              </p>
            </li>
            <li>
              <h3>Start searching</h3>
              <p>
                The app installs without an administrator password and adds an icon to your desktop. Open it and go to <b>Find businesses</b>.
              </p>
            </li>
          </ol>
          <DownloadButton href={installer.href} size={installer.size} version={installer.version} />
        </div>
      </section>

      <section id="yelp" className="wrap yelp">
        <div>
          <h2>Add your own Yelp key, if you want one</h2>
          <p>You do not need it to find, save or export leads. A key adds Yelp as one more place to look.</p>
          <ol className="plain-steps">
            <li>
              Create an app on{' '}
              <a href="https://www.yelp.com/developers/v3/manage_app" target="_blank" rel="noreferrer">
                Yelp’s developer site
              </a>
              . Yelp offers a trial, then charges for its plans.
            </li>
            <li>Copy the API Key, not the Client ID.</li>
            <li>
              In the app, open <b>Settings</b>, paste it under <b>Yelp</b> and choose <b>Check and save key</b>.
            </li>
          </ol>
          <p>
            Yelp’s terms limit what you can do with its listings, so the app shows them as a preview for 24 hours and does not export them. The key is
            encrypted on your PC and sent only to Yelp.
          </p>
        </div>
        <Image src={keyShot} alt="The Sources panel in Settings, with a box for the Yelp API key" sizes="(max-width: 860px) 100vw, 520px" />
      </section>

      <section id="questions" className="wrap questions">
        <h2>Questions</h2>
        <div>
          {QUESTIONS.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="last">
        <div className="wrap">
          <h2>Start with one city</h2>
          <DownloadButton href={installer.href} size={installer.size} version={installer.version} />
          <p className="checksum">
            SHA-256 checksum of the installer
            <code>{installer.sha256}</code>
          </p>
        </div>
      </section>

      <footer className="wrap footer">
        <p>
          Business data from the{' '}
          <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noreferrer">
            Overture Maps Foundation
          </a>{' '}
          and{' '}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © OpenStreetMap contributors
          </a>
          .
        </p>
        <p>Lead Extractor is not affiliated with or endorsed by Yelp, Microsoft or Overture Maps.</p>
      </footer>
    </>
  )
}
