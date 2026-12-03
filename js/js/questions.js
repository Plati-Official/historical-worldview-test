// Each weight is [zero-based axis index, signed contribution].
export const questions = [
  { id: 1, text: "When the Venetians and Crusaders attacked Constantinople in 1204, my sympathies lie with:", answers: [
    {"label":"A","text":"The Byzantines - the sack of Constantinople was illegitimate outrage and betrayal of christian brothers","uncertain":false,"weights":[[6,1],[8,-1]]},
    {"label":"B","text":"The Venetians - Byzantines should have paid their Venetian debts","uncertain":false,"weights":[[7,1],[9,-1],[8,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 2, text: "The Knyaz Vladimir adopted Orthodox Christianity instead of Islam or Judaism because:", answers: [
    {"label":"A","text":"He saw neighboring Christian Byzantium as most powerful state with Jewish and Muslim ones being comparably weaker","uncertain":false,"weights":[[7,2]]},
    {"label":"B","text":"He saw the light of Christ and understood what one true faith was","uncertain":false,"weights":[[7,-2]]},
    {"label":"C","text":"He saw Christianity most compatible with society he governed, especially considering the love of Russians for Alcohol","uncertain":false,"weights":[[2,1],[7,2]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 3, text: "The Pornocracy (Saeculum obscurum) of 10th century Papal States as well as much later Borgia period was", answers: [
    {"label":"A","text":"An unfortunate series of coincidences where poorly and carelessly chosen Popes committed sinful conduct","uncertain":false,"weights":[[5,2],[6,1]]},
    {"label":"B","text":"The lowest point of institutional Catholicism caused by prolonged period of friction between Christian Kings and Papacy","uncertain":false,"weights":[[6,-1],[7,1]]},
    {"label":"C","text":"Zenith of Christianity and life-affirming explosion that was never repeated","uncertain":false,"weights":[[7,-2],[4,1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 4, text: "European colonialism overall:", answers: [
    {"label":"A","text":"Brought more good than harm to colonized peoples","uncertain":false,"weights":[[8,2],[4,1],[3,2]]},
    {"label":"B","text":"Brought more harm than good to colonized peoples","uncertain":false,"weights":[[8,-2]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 5, text: "Roman Empire succeeded and lasted:", answers: [
    {"label":"A","text":"Despite being an Empire, thanks to Republican legacy","uncertain":false,"weights":[[0,2],[1,1],[2,1]]},
    {"label":"B","text":"Thanks to being an Empire, free of Republicanism slowing it down","uncertain":false,"weights":[[0,-2],[1,-1],[2,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 6, text: "Soviet Union emerged victorious after the World War 2", answers: [
    {"label":"A","text":"Thanks to Stalin","uncertain":false,"weights":[[1,-3],[4,1],[0,-2]]},
    {"label":"B","text":"Despite Stalin","uncertain":false,"weights":[[1,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 7, text: "The rise of Europe as global hegemon through colonization was achieved:", answers: [
    {"label":"A","text":"Mostly due to superior institutions, military experience, technological advancement and better\nhuman capital","uncertain":false,"weights":[[3,2],[7,1]]},
    {"label":"B","text":"Mostly due to series of lucky coincidences for Europeans and unfortunate situations colonized peoples found themselves such as internal division, diseases and disasters","uncertain":false,"weights":[[5,2],[3,-1]]},
    {"label":"C","text":"Hard to say / Don’t know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 8, text: "Rome fell in", answers: [
    {"label":"A","text":"27 BC, when Republic was decisively abolished","uncertain":false,"weights":[[0,2],[1,2]]},
    {"label":"B","text":"476 CE, when last Western Emperor was deposed","uncertain":false,"weights":[]},
    {"label":"C","text":"1453 CE, when Ottomans conquered Constantinople","uncertain":false,"weights":[[2,2],[1,1],[7,-1]]},
    {"label":"E","text":"Hard to say / Don’t know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 9, text: "The abolition of the Atlantic slave trade in the nineteenth century was primarily the result of:", answers: [
    {"label":"A","text":"Changes in economic interests, political power, and the material circumstances of Atlantic societies.","uncertain":false,"weights":[[7,2],[6,-1]]},
    {"label":"B","text":"The triumph of moral convictions, religious activism, and new ideas about human dignity.","uncertain":false,"weights":[[7,-2],[6,1],[3,-1]]},
    {"label":"C","text":"Hard to say / Don’t know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 10, text: "The French Revolution of 1789 was:", answers: [
    {"label":"A","text":"Bourgeois class toppling aristocrats and seizing power for themselves instead","uncertain":false,"weights":[[7,2],[2,1]]},
    {"label":"B","text":"Emancipation and liberation of centuries long oppressed peoples toppling ancient regime","uncertain":false,"weights":[[7,-2],[4,-2],[2,-2]]},
    {"label":"C","text":"Hard to say / Don’t know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 11, text: "The highly successful expansion of the early Islamic Caliphate was driven primarily by:", answers: [
    {"label":"A","text":"Religious conviction, a unifying spiritual vision, and the ideological energy of the new faith.","uncertain":false,"weights":[[7,-2]]},
    {"label":"B","text":"Military opportunities, the exhaustion of neighboring empires, and the material rewards of conquest.","uncertain":false,"weights":[[7,2],[5,1]]},
    {"label":"C","text":"The will of God and piousness of The Last Prophet, peace be upon him","uncertain":false,"weights":[[7,-2],[5,-2],[1,-1]]},
    {"label":"D","text":"Hard to say / Don’t know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 12, text: "The Greatest Republic pre-Industrial Revolution Europe saw was:", answers: [
    {"label":"A","text":"Rome, with its sophisticated institutions, traditions and governance of the aristocrats","uncertain":false,"weights":[[4,2],[1,1],[2,2]]},
    {"label":"B","text":"France, with its unprecedented emancipation, universal rights and egalitarian values","uncertain":false,"weights":[[4,-2],[2,-1],[6,1]]},
    {"label":"C","text":"Different republic / Hard to say / Don’t know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 13, text: "The collapse of the Soviet Union was caused primarily by:", answers: [
    {"label":"A","text":"Interventions, sanctions and intensive competition from the United States.","uncertain":false,"weights":[[7,1]]},
    {"label":"B","text":"Economic stagnation, shortages, fiscal pressures and ineffectiveness of the Soviet system.","uncertain":false,"weights":[[7,2],[1,1]]},
    {"label":"C","text":"Profound immorality, oppression, gulags, censorship and ideological hypocrisy","uncertain":false,"weights":[[6,2],[7,-1],[9,1]]},
    {"label":"D","text":"Gorbachev","uncertain":false,"weights":[[1,-2],[8,1]]},
    {"label":"E","text":"Hard to say / Don’t know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 14, text: "The political fragmentation of the Holy Roman Empire, with its numerous principalities, free cities, and autonomous estates, was:", answers: [
    {"label":"A","text":"A valuable alternative to centralized monarchy, allowing political experimentation and the preservation of local liberties.","uncertain":false,"weights":[[0,2],[1,1],[9,1],[8,-1]]},
    {"label":"B","text":"An unfortunate weakness that prevented the emergence of a coherent, effective imperial state.","uncertain":false,"weights":[[0,-2],[8,2]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 15, text: "The success and lasting influence of the Protestant Reformation resulted primarily from:", answers: [
    {"label":"A","text":"Political interests of German princes seeking autonomy, economic opportunities, and changing distributions of power.","uncertain":false,"weights":[[7,2],[6,-1]]},
    {"label":"B","text":"Spiritual degradation, greed and corruption of the Catholic church and genuine desire to restore authentic Christianity.","uncertain":false,"weights":[[7,-2],[6,1]]},
    {"label":"C","text":"Gustavus Adolphus, victorious Lion of the North","uncertain":false,"weights":[[1,-2],[4,1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 16, text: "The Roman distinction between civilized Romans and barbarians:", answers: [
    {"label":"A","text":"Reflected a genuine difference between a highly developed civilization and backwards societies at significantly lower levels of political and cultural development.","uncertain":false,"weights":[[3,2],[4,1],[8,1]]},
    {"label":"B","text":"Was an arrogant and misleading division between different societies, many of which possessed institutions and traditions of their own.","uncertain":false,"weights":[[3,-2],[6,-1],[8,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 17, text: "The dissolution of European colonial empires after World War II was:", answers: [
    {"label":"A","text":"An unfortunate destruction of imperial political systems that had provided stability, integration, and international influence.","uncertain":false,"weights":[[8,2],[0,-1],[2,1],[3,1]]},
    {"label":"B","text":"A necessary liberation of oppressed peoples from foreign domination.","uncertain":false,"weights":[[8,-2],[6,1]]},
    {"label":"C","text":"Conclusion of ineffective economic system of colonial extraction, replaced with more efficient and subtle modes of exploitation","uncertain":false,"weights":[[7,2],[6,-1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 18, text: "Baltic crusades were:", answers: [
    {"label":"A","text":"A disguise for German colonization of divided tribals that effectively enslaved ethnic Estonians and Latvians","uncertain":false,"weights":[[8,-2],[7,1],[3,-1]]},
    {"label":"B","text":"Late, but necessary christianization and enlightenment of illiterate pagans","uncertain":false,"weights":[[3,2],[8,1],[7,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 19, text: "The political fragmentation of Renaissance Italy into city-states, republics, duchies, and competing principalities was:", answers: [
    {"label":"A","text":"One of the greatest advantages of Italian civilization, producing extraordinary commercial, artistic, institutional, and intellectual achievements","uncertain":false,"weights":[[0,2],[7,1]]},
    {"label":"B","text":"A disastrous failure of political integration that left Italy vulnerable to foreign domination and prevented it from realizing its potential as a unified power","uncertain":false,"weights":[[0,-2],[8,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 20, text: "The conquests of Alexander the Great were primarily:", answers: [
    {"label":"A","text":"The achievement of an exceptional individual whose genius, ambition, and personal leadership transformed the ancient world.","uncertain":false,"weights":[[1,-2],[4,1],[2,-1]]},
    {"label":"B","text":"The product of the Macedonian military system and institutional reforms inherited from Philip II","uncertain":false,"weights":[[1,2],[2,1]]},
    {"label":"C","text":"Series of coincidences that lead to rise of Macedon being at the right place, at the right time","uncertain":false,"weights":[[5,2]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 21, text: "During the 19th century, the world was still genuinely and objectively divided between Civilized, Half-Civilized, Barbarians and Savages.", answers: [
    {"label":"A","text":"Agree","uncertain":false,"weights":[[3,2],[4,1]]},
    {"label":"B","text":"Disagree","uncertain":false,"weights":[[3,-2],[6,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 22, text: "The Ottoman conquest of Constantinople in 1453 was:", answers: [
    {"label":"A","text":"The nearly inevitable conclusion of centuries of Byzantine decline and Ottoman expansion, which had made the city's survival increasingly impossible.","uncertain":false,"weights":[[5,-2],[7,1]]},
    {"label":"B","text":"A contingent outcome that could have been reversed by different diplomatic decisions, military circumstances, or timely foreign assistance.","uncertain":false,"weights":[[5,2]]},
    {"label":"C","text":"The fulfillment of divine providence, which had determined that the ancient Christian capital would pass into Muslim hands.","uncertain":false,"weights":[[5,-2],[7,-2]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 23, text: "Roman slavery should be approached primarily as:", answers: [
    {"label":"A","text":"A profound moral injustice that should remain central to our judgment of Roman civilization, regardless of its acceptance in antiquity.","uncertain":false,"weights":[[6,2],[4,-2]]},
    {"label":"B","text":"An institution that was moral and reasonable within economic conditions, legal practices and customs of the ancient Mediterranean.","uncertain":false,"weights":[[6,-2],[7,1],[4,1],[9,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 24, text: "The medieval Crusades were driven primarily by:", answers: [
    {"label":"A","text":"Genuine religious conviction, the desire for salvation, and the belief that defending or recovering holy places was a sacred obligation.","uncertain":false,"weights":[[7,-2]]},
    {"label":"B","text":"Ambition, craving for material rewards, political competition, and the practical interests of European elites and institutions.","uncertain":false,"weights":[[7,2]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 25, text: "The most important legacy of Napoleon Bonaparte was:", answers: [
    {"label":"A","text":"The enduring administrative, legal, educational, and governmental institutions established or consolidated during his rule.","uncertain":false,"weights":[[1,2],[2,-1],[1,-1]]},
    {"label":"B","text":"The demonstration of what exceptional ambition, personal authority, military genius, and decisive leadership of a single man could accomplish in a remarkably short period.","uncertain":false,"weights":[[1,-2],[4,1],[2,-1]]},
    {"label":"C","text":"The demonstration that one ruthless man, unrestricted by law, can trample on the institutions and kill Europeans on an unprecedented scale comparable to Hitler","uncertain":false,"weights":[[6,1],[1,2],[9,1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 26, text: "European descriptions of the Mongol Empire as an alien, brutal and barbaric force were:", answers: [
    {"label":"A","text":"Largely expressions of religious hostility and cultural arrogance toward a sophisticated society with institutions and achievements comparable to those of European powers.","uncertain":false,"weights":[[3,-2],[6,-1]]},
    {"label":"B","text":"Mostly true reflections of substantial differences in the political, social, and institutional development of the societies involved.","uncertain":false,"weights":[[3,2]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 27, text: "The Black Death's role in the transformation of medieval European society was:", answers: [
    {"label":"A","text":"An extraordinary historical accident whose demographic consequences transformed labor relations, political institutions, and economic possibilities in ways that could hardly have been predicted.","uncertain":false,"weights":[[5,2],[2,-1]]},
    {"label":"B","text":"An acceleration of deeper economic and social transformations already emerging within medieval Europe, which would eventually have challenged the existing order regardless of the pandemic.","uncertain":false,"weights":[[5,-2],[2,1],[7,1]]},
    {"label":"C","text":"A divine punishment for the moral and spiritual corruption of medieval Christendom.","uncertain":false,"weights":[[7,-2],[5,-2],[6,1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 28, text: "The destruction of Baghdad by the Mongols in 1258 should primarily be regarded as:", answers: [
    {"label":"A","text":"An atrocity and civilizational catastrophe whose moral character remains clear regardless of the military practices and political expectations of the thirteenth century.","uncertain":false,"weights":[[6,2],[8,-1]]},
    {"label":"B","text":"An event that was justified considering the context of medieval warfare, Mongol imperial strategy, the Abbasid political situation, and contemporary expectations concerning resistance and submission.","uncertain":false,"weights":[[6,-2],[8,1],[7,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 29, text: "The Haitian Revolution was:", answers: [
    {"label":"A","text":"Explosion of revolutionary ideals of freedom, equality, and human dignity that inspired enslaved people to challenge an oppressive order despite overwhelming obstacles.","uncertain":false,"weights":[[7,-2],[4,-2],[2,-1],[6,1],[8,-2]]},
    {"label":"B","text":"The inevitable outcome of plantation slavery, imperial warfare, economic disruption, and shifting military opportunities that created the conditions for a successful uprising.","uncertain":false,"weights":[[7,2],[5,-1]]},
    {"label":"C","text":"A dark day that doomed Haiti to remain a state it is today","uncertain":false,"weights":[[2,1],[4,2],[3,2]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 30, text: "Extensive political liberties of the Polish-Lithuanian Commonwealth were:", answers: [
    {"label":"A","text":"Remarkable protections against centralized tyranny and expressions of a political tradition that valued consent, aristocratic liberty, and constitutional limitations on power.","uncertain":false,"weights":[[0,2],[1,2],[2,1]]},
    {"label":"B","text":"Destructive institutional weaknesses that undermined effective government, enabled political paralysis, and contributed to the Commonwealth's eventual destruction.","uncertain":false,"weights":[[0,-2],[9,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 31, text: "The Mughal Empire achieved its greatest successes primarily through:", answers: [
    {"label":"A","text":"The exceptional personal abilities, judgment, military talent, and political vision of rulers such as Babur and Akbar.","uncertain":false,"weights":[[1,-2],[4,1]]},
    {"label":"B","text":"Its increasingly sophisticated administrative structures, revenue institutions, military organization, and established procedures of imperial governance.","uncertain":false,"weights":[[1,2],[0,-1]]},
    {"label":"C","text":"Tolerance of different faiths, customs and inclusiveness of incredibly diverse peoples inhabiting Indian subcontinent","uncertain":false,"weights":[[3,-2],[6,-1],[4,-1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 32, text: "When comparing the Mesoamerican and Andean civilizations with contemporary European kingdoms, it is more accurate to conclude that:", answers: [
    {"label":"A","text":"They represented different but sophisticated forms of human civilization, whose achievements in various fields equaled if not exceeded European ones.","uncertain":false,"weights":[[3,-2]]},
    {"label":"B","text":"Europeans were incomparably more developed, institutionally sophisticated and technologically advanced.","uncertain":false,"weights":[[3,2]]},
    {"label":"C","text":"If it weren’t for the diseases, they would kick Europeans back into the Sea","uncertain":false,"weights":[[5,2],[3,-1],[8,-1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 33, text: "Child labor during the British Industrial Revolution should primarily be considered:", answers: [
    {"label":"A","text":"A morally unacceptable exploitation of vulnerable people that should weigh heavily against the social and economic achievements of industrialization.","uncertain":false,"weights":[[6,2],[4,-1]]},
    {"label":"B","text":"A historical phenomenon that was moral within contemporary customs, household survival strategies and the understanding of childhood of the period.","uncertain":false,"weights":[[6,-2],[7,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 34, text: "Golden Age of arts, music and sciences are possible only after decades of bloodshed, conquest and subjugation:", answers: [
    {"label":"A","text":"Yes, before every Golden Age was an age of strife and war","uncertain":false,"weights":[[5,-2],[8,1],[7,-2]]},
    {"label":"B","text":"No, Golden Ages appear mostly independent of previous conflict","uncertain":false,"weights":[[5,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 35, text: "Constantine the Great's embrace of Christianity was motivated primarily by:", answers: [
    {"label":"A","text":"Genuine religious conviction and a profound spiritual transformation that changed the religious trajectory of the Roman world.","uncertain":false,"weights":[[7,-2]]},
    {"label":"B","text":"Political calculation, the need for ideological cohesion, and the advantages of cultivating a growing religious community within the imperial system.","uncertain":false,"weights":[[7,2]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 36, text: "The emancipation of the Russian serfs in 1861 was:", answers: [
    {"label":"A","text":"An example of how major social problems could be addressed through cautious reform while preserving the continuity and legitimacy of established institutions.","uncertain":false,"weights":[[2,2],[1,1],[9,1]]},
    {"label":"B","text":"An excessively timid attempt to preserve an obsolete order that required far more radical reconstruction of property relations and political authority.","uncertain":false,"weights":[[2,-2],[4,-2],[9,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 37, text: "The ruin of ‘Comparatively Tolerant’ Empires such as Al-Andalus and Ottoman Empire:", answers: [
    {"label":"A","text":"Was caused by excess of Tolerance","uncertain":false,"weights":[[3,1],[7,1],[4,1]]},
    {"label":"B","text":"Was caused by diminution of Tolerance","uncertain":false,"weights":[[3,-2],[6,1]]},
    {"label":"C","text":"Was caused by factors, among which Tolerance was of small importance","uncertain":false,"weights":[[7,2],[6,-1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 38, text: "The exclusion of women, slaves, and many resident foreigners from political participation in ancient Athens:", answers: [
    {"label":"A","text":"Fundamentally diminishes its reputation as a democracy, since political systems should be assessed against principles of human equality that extend beyond their contemporary definitions of citizenship.","uncertain":false,"weights":[[6,2],[4,-2],[9,-1]]},
    {"label":"B","text":"Should be understood primarily through ancient conceptions of citizenship, political obligation, social status, and the historical alternatives available to Greek societies.","uncertain":false,"weights":[[6,-2]]},
    {"label":"C","text":"Shows that a successful republic must remain undemocratic or democratically restricted","uncertain":false,"weights":[[4,2],[1,1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 39, text: "The British introduction of European-style education and administrative practices in nineteenth-century India was:", answers: [
    {"label":"A","text":"Benign transfer of genuinely more advanced scientific, technical, and institutional knowledge from a society that had developed important advantages in those fields.","uncertain":false,"weights":[[3,2],[8,1]]},
    {"label":"B","text":"An unequal cultural encounter whose supposed civilizing mission obscured sophisticated indigenous intellectual traditions and falsely treated European civilization as the universal standard.","uncertain":false,"weights":[[3,-2],[8,-1],[6,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 40, text: "The creation of the Mongol Empire was:", answers: [
    {"label":"A","text":"The consequence of exceptionally favorable circumstances, shifting tribal alliances, vulnerable neighboring states, and contingent military successes that could readily have produced a different outcome.","uncertain":false,"weights":[[5,2],[7,1]]},
    {"label":"B","text":"The culmination of structural developments in steppe warfare, military organization, and Eurasian political relations that made the rise of a great nomadic empire increasingly likely.","uncertain":false,"weights":[[5,-2],[7,1]]},
    {"label":"C","text":"The brilliance, genius and iron will of Genghis Khan who built his empire from nothing but dirt","uncertain":false,"weights":[[1,-2],[4,1],[7,-2]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 41, text: "The practice of human sacrifice in the Aztec Empire should primarily be understood as:", answers: [
    {"label":"A","text":"A profound moral evil whose condemnation should not be weakened by appeals to religious tradition, cultural difference, or historical context.","uncertain":false,"weights":[[6,2]]},
    {"label":"B","text":"A religious and political institution that must first be interpreted through Mesoamerican cosmology, social organization, and contemporary understandings of sacred obligation.","uncertain":false,"weights":[[6,-2],[7,-1],[3,-2]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 42, text: "The unification of Germany and Italy was:", answers: [
    {"label":"A","text":"The long-overdue creation of a powerful and coherent states","uncertain":false,"weights":[[0,-2],[2,-1],[8,2]]},
    {"label":"B","text":"The unfortunate destruction of regional political diversity and local sovereignty  ","uncertain":false,"weights":[[0,2],[2,1],[8,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough","uncertain":true,"weights":[]}
  ] },
  { id: 43, text: "The Meiji Restoration in Japan was primarily:", answers: [
    {"label":"A","text":"A necessary and extraordinary leap into modernity","uncertain":false,"weights":[[2,-2],[7,1]]},
    {"label":"B","text":"Destructive rupture with centuries of accumulated traditions","uncertain":false,"weights":[[2,2]]},
    {"label":"C","text":"The Emperor restoring his power and authority, previously seized by Shogunate","uncertain":false,"weights":[[9,2],[1,-1],[2,1]]},
    {"label":"D","text":"Hard to say / Don't know enough","uncertain":true,"weights":[]}
  ] },
  { id: 44, text: "The Union's victory in the American Civil War was:", answers: [
    {"label":"A","text":"Practically inevitable given its overwhelming industrial and demographic advantages  ","uncertain":false,"weights":[[5,-1],[7,1]]},
    {"label":"B","text":"Inevitable due to Union being on the right side of history, battling for emancipation and human dignity","uncertain":false,"weights":[[5,-2],[6,2],[7,-2]]},
    {"label":"C","text":"Far from inevitable and dependent on particular decisions, battlefield fortunes and potential alliances","uncertain":false,"weights":[[5,2]]},
    {"label":"D","text":"Hard to say / Don't know enough","uncertain":true,"weights":[]}
  ] },
  { id: 45, text: "The Inquisition was:", answers: [
    {"label":"A","text":"A largely beneficial institution that introduced orderly judicial procedures and restrained mob violence, lynching, and arbitrary persecution.","uncertain":false,"weights":[[1,2],[6,-1],[9,1]]},
    {"label":"B","text":"An oppressive institution that institutionalized religious persecution, torture, and suppression of dissent.","uncertain":false,"weights":[[6,2],[4,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 46, text: "The Industrial Revolution began in Britain rather than elsewhere primarily because of:", answers: [
    {"label":"A","text":"Colonial exploitation, the Atlantic slave trade, and wealth extracted from conquered peoples.","uncertain":false,"weights":[[7,2]]},
    {"label":"B","text":"A series of fortunate coincidences and historical accidents that could just as easily have favored another country.","uncertain":false,"weights":[[5,2]]},
    {"label":"C","text":"Centuries of development of institutions, property rights, economic freedoms, and political stability.","uncertain":false,"weights":[[2,2],[1,1],[7,1]]},
    {"label":"D","text":"Britain's abundant coal reserves, geographic location, terrain and climate","uncertain":false,"weights":[[7,2],[5,-1]]},
    {"label":"E","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 47, text: "Which one, if any, of these mass invasions was long-term beneficial to Europe?", answers: [
    {"label":"A","text":"Viking Conquests, including Normans and Varangians","uncertain":false,"weights":[[8,1]]},
    {"label":"B","text":"Islamic Conquests, including Andalusia and Ottomans","uncertain":false,"weights":[[8,1]]},
    {"label":"C","text":"Both were beneficial","uncertain":false,"weights":[[8,2]]},
    {"label":"D","text":"None were beneficial","uncertain":false,"weights":[[8,-1]]},
    {"label":"E","text":"Hard to say / Don't know enough","uncertain":true,"weights":[]}
  ] },
  { id: 48, text: "Medieval feudalism was:", answers: [
    {"label":"A","text":"A practical system of mutual obligations that provided protection, stability, and local order in an otherwise dangerous world.","uncertain":false,"weights":[[6,-2],[2,1],[9,1],[4,1]]},
    {"label":"B","text":"An oppressive system of hereditary privilege, exploitation, and subjugation of the peasantry.","uncertain":false,"weights":[[6,2],[4,-2]]},
    {"label":"C","text":"Degenerative system compared to sophisticated Roman system of institutionalism, citizenship, slavery and aristocratic senatorial rule","uncertain":false,"weights":[[1,2],[4,2],[3,1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 49, text: "The failures of Napoleon's and Hitler's invasions of Russia demonstrated that:", answers: [
    {"label":"A","text":"Russia is practically unconquerable thanks to its vast territory, fortitude of its population and their extraordinary capacity to withstand foreign invasions.","uncertain":false,"weights":[[5,-2],[7,-1]]},
    {"label":"B","text":"The legendary Russian Winter was the decisive factor that destroyed both invading armies.","uncertain":false,"weights":[[5,-2],[7,-2]]},
    {"label":"C","text":"Both invasions failed primarily because of military miscalculations, logistical failures, and flawed strategic decisions rather than any inherent Russian invincibility.","uncertain":false,"weights":[[7,2],[5,1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 50, text: "Mao Zedong's rule over China was:", answers: [
    {"label":"A","text":"A revolutionary transformation that unified China, ended foreign humiliation, and laid the foundations of its emergence as a modern great power.","uncertain":false,"weights":[[2,-2],[0,-1],[8,-1],[4,-1],[9,-1]]},
    {"label":"B","text":"A disastrous period of ideological fanaticism, mass repression, and destructive social experiments that obstructed China's development.","uncertain":false,"weights":[[6,1],[2,2],[9,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 51, text: "Afghanistan's reputation as the Graveyard of Empires is:", answers: [
    {"label":"A","text":"Well deserved, as its geography, fiercely independent peoples, and traditions of resistance make foreign conquest and long-term domination practically impossible.","uncertain":false,"weights":[[5,-2],[7,-2],[8,-1]]},
    {"label":"B","text":"A romantic historical myth, since numerous empires successfully conquered Afghanistan, while modern failures resulted from specific political and military circumstances.","uncertain":false,"weights":[[7,2],[5,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 52, text: "The exceptional military reputation of mountain peoples, such as Caucasian Mamluks, Scottish Highlanders, and Nepalese Gurkhas, is primarily explained by:", answers: [
    {"label":"A","text":"The harsh mountain environment, which naturally produces tougher, more resilient, and formidable warriors.","uncertain":false,"weights":[[5,-2],[7,-1]]},
    {"label":"B","text":"Distinctive martial cultures, traditions of independence, and generations of warfare that cultivated exceptional fighting abilities, not necessarily related to geography","uncertain":false,"weights":[[2,1],[7,1]]},
    {"label":"C","text":"Overexaggerated romanticization of mountain people, since ‘lowlanders’ have plenty of great warriors and martial traditions as well","uncertain":false,"weights":[[7,2]]},
    {"label":"E","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 53, text: "Without European intervention/colonialism, Subsaharan Africa would become developed, industrialized and powerful region on its own in due time:", answers: [
    {"label":"A","text":"No, it would remain undeveloped and other foreign powers would eventually subjugate them instead","uncertain":false,"weights":[[3,2],[5,-1],[8,1]]},
    {"label":"B","text":"Yes, they would catch up and establish technologically advanced, economically prosperous and institutionally sophisticated societies","uncertain":false,"weights":[[3,-2],[8,-1],[7,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 54, text: "Good Guys won World War II", answers: [
    {"label":"A","text":"Agree","uncertain":false,"weights":[[6,2],[7,-1],[4,-1],[0,1],[8,-1]]},
    {"label":"B","text":"Agree, but among them were Bad Guys too","uncertain":false,"weights":[[6,1],[6,-1]]},
    {"label":"C","text":"Disagree","uncertain":false,"weights":[]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 55, text: "Art was much better when it was commissioned by Aristocrats in highly hierarchical societies than it is now:", answers: [
    {"label":"A","text":"Agree, without nobles funding artists, we would not get all these masterpieces","uncertain":false,"weights":[[4,2],[2,1]]},
    {"label":"B","text":"Disagree, true artistic expression began with era of emancipation, equality and progressivism","uncertain":false,"weights":[[4,-2],[2,-1],[7,-1]]},
    {"label":"C","text":"Social stratification has nothing to do with art quality","uncertain":false,"weights":[]},
    {"label":"E","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 56, text: "We must denounce ‘Great People’ of history for their immoral acts despite their obvious accomplishments:", answers: [
    {"label":"A","text":"Agree, moral evaluation cannot escape historical individuals, however competent and successful","uncertain":false,"weights":[[6,2]]},
    {"label":"B","text":"Disagree, greatness and historical impact of past men exceeds their supposedly unethical actions","uncertain":false,"weights":[[1,-2],[4,1],[6,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 57, text: "With every century that passed, humankind progressed to a more socially developed and morally superior system of organizing themselves:", answers: [
    {"label":"A","text":"Agree, a clear pattern of social progress is evident","uncertain":false,"weights":[[5,-2],[2,-2],[7,-2],[9,-1]]},
    {"label":"B","text":"Disagree, many desirable social practices were lost while many undesirable were adopted","uncertain":false,"weights":[[2,1],[5,1],[7,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 58, text: "The fact Jewish people were repeatedly persecuted and exiled from states throughout Europe:", answers: [
    {"label":"A","text":"Shows the enduring discrimination and xenophobia of Europeans who constantly exploited and oppressed vulnerable community","uncertain":false,"weights":[[6,2],[3,-2]]},
    {"label":"B","text":"Demonstrates natural reaction to the consistently incompatible and ill conduct of Jews within European societies","uncertain":false,"weights":[[3,2]]},
    {"label":"C","text":"Highlights resentment and envy of Europeans towards socially cohesive, intellectually vibrant and commercially competent superior community","uncertain":false,"weights":[[3,2],[7,1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 59, text: "Manchurian declaration of war on China was", answers: [
    {"label":"A","text":"Justified, as stipulated in the Seven Grievances","uncertain":false,"weights":[[9,2],[8,1]]},
    {"label":"B","text":"Invasion masquerading as restoration of justice where Grievances was only a pretext","uncertain":false,"weights":[[7,2],[8,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough","uncertain":true,"weights":[]}
  ] },
  { id: 60, text: "The execution of Imperial Romanov family was a normatively justified act", answers: [
    {"label":"A","text":"Agree, the prolonged oppression of Russian peoples demanded retribution","uncertain":false,"weights":[[9,-2],[2,-2],[4,-2]]},
    {"label":"B","text":"Disagree, it was a lawless and illegitimate act of regicide","uncertain":false,"weights":[[9,2],[1,1],[2,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 61, text: "The Franco-Ottoman alliance was:", answers: [
    {"label":"A","text":"Sacrilegious betrayal of Christendom by France","uncertain":false,"weights":[[7,-2],[6,1]]},
    {"label":"B","text":"An example of brilliant diplomacy, unshackled by ideological or religious conviction","uncertain":false,"weights":[[7,2],[9,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 62, text: "Saladin's greatest legacy is:", answers: [
    {"label":"A","text":"Conquest of Jerusalem, defeat of Crusaders and founding of a Dynasty","uncertain":false,"weights":[[1,-1],[8,1]]},
    {"label":"B","text":"Piousness, mercy and religious tolerance","uncertain":false,"weights":[[7,-1],[3,-1],[6,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 63, text: "The roots of United States success primarily lie in the Founding Fathers", answers: [
    {"label":"A","text":"Agree","uncertain":false,"weights":[[1,-1],[4,1]]},
    {"label":"B","text":"Disagree","uncertain":false,"weights":[]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 64, text: "The feminist movement and the emancipation of women since the nineteenth century was primarily:", answers: [
    {"label":"A","text":"A long-overdue liberation of half of humanity from centuries of unjust subordination, exclusion and discrimination","uncertain":false,"weights":[[4,-2],[6,1],[2,-1]]},
    {"label":"B","text":"Inevitable consequence of industrialization, demographic changes, women's participation in the workforce and the declining economic importance of traditional gender roles","uncertain":false,"weights":[[7,2],[5,-1]]},
    {"label":"C","text":"Irreparable loss to longstanding family and social structures whose importance and benefits were mistakenly perceived as negative","uncertain":false,"weights":[[2,2],[4,1]]},
    {"label":"D","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 65, text: "Concert of Europe was generally beneficial time period of peace where suppression of revolutions and liberal movements was necessary to facilitate it", answers: [
    {"label":"A","text":"Agree, regional stability was more important than entertaining political and social turmoil","uncertain":false,"weights":[[2,2],[4,1],[8,1]]},
    {"label":"B","text":"Disagree, no amount of international peace can justify oppressing self-determination and freedoms of peoples","uncertain":false,"weights":[[8,-2],[6,1],[2,-1],[9,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 66, text: "Regardless of the subsequent conduct of the state, the legitimacy of the founding and establishment of Israel in 1948 must be viewed primarily through:", answers: [
    {"label":"A","text":"The historical and moral right of the Jewish/Palestinian people to national self-determination in their ancestral homeland","uncertain":false,"weights":[[8,-2],[6,1],[9,-1]]},
    {"label":"B","text":"The international diplomatic and legal framework established through the British Mandate, the United Nations Partition Plan, and the international recognition statehood","uncertain":false,"weights":[[9,2],[1,1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 67, text: "The American doctrine of Manifest Destiny and the westward expansion of the United States during the nineteenth century should primarily be regarded as:", answers: [
    {"label":"A","text":"Overwhelmingly beneficial expansion of a more institutionally and technologically advanced civilization, bringing republican government, economic development and modern infrastructure to less developed peoples","uncertain":false,"weights":[[3,2],[8,2]]},
    {"label":"B","text":"An unjust imperial conquest, driven by the dispossession of Indigenous peoples, aggression against neighboring states and wrong belief that one nation possessed a superior right to the lands inhabited by others","uncertain":false,"weights":[[8,-2],[3,-2],[6,1],[4,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 68, text: "The Russian conquest and colonization of Siberia from the late sixteenth century onward should primarily be regarded as:", answers: [
    {"label":"A","text":"Overwhelmingly beneficial expansion of a more institutionally and technologically advanced civilization, bringing organized administration, economic development, infrastructure and integration into a sophisticated imperial system to less developed peoples","uncertain":false,"weights":[[3,2],[8,2]]},
    {"label":"B","text":"An unjust imperial conquest, driven by the subjugation of Indigenous Siberian peoples, coercive extraction of tribute, suppression of local autonomy and wrong belief that Russian sovereignty possessed a superior claim over the lands of others","uncertain":false,"weights":[[8,-2],[3,-1],[6,1],[4,-1]]},
    {"label":"C","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 69, text: "The driving force of History is mainly:", answers: [
    {"label":"A","text":"Great individuals","uncertain":false,"weights":[[1,-2],[4,1]]},
    {"label":"B","text":"Material contradictions","uncertain":false,"weights":[[7,1],[5,-1]]},
    {"label":"C","text":"Ideas","uncertain":false,"weights":[[7,-2]]},
    {"label":"D","text":"History has no force behind it","uncertain":false,"weights":[[5,2]]},
    {"label":"E","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] },
  { id: 70, text: "Of all listed, what is the single biggest historical ‘contributor’ to European civilization?", answers: [
    {"label":"A","text":"Its Rulers","uncertain":false,"weights":[[1,-2],[4,1]]},
    {"label":"B","text":"Christianity","uncertain":false,"weights":[[7,-2],[2,1],[4,-1]]},
    {"label":"C","text":"Roman Institutions","uncertain":false,"weights":[[1,2],[2,1],[9,1]]},
    {"label":"D","text":"Human Rights","uncertain":false,"weights":[[6,2],[4,-2],[3,-1]]},
    {"label":"E","text":"Colonialism","uncertain":false,"weights":[[8,1],[7,2]]},
    {"label":"F","text":"Hard to say / Don't know enough.","uncertain":true,"weights":[]}
  ] }
];
