# BRICKWAY · City driving

## Try the cars

Open **BRICKWAY-Chapter-II.html** and select **Test drive**. Use Prev or Next to compare 13 vehicles, switch between front and rear views, then choose Drive. The numbers compare acceleration and steering with No. 19. The speed estimate assumes a straight road, a healthy engine and no boost. Reload for the menu. The preview uses a temporary profile.

| Vehicle | Driving character |
| --- | --- |
| Pip compact | Tightest steering and a modest top speed |
| Atlas saloon | Gentle steering and a slower launch |
| Vela sport | Quick acceleration and a high top speed |
| Patrol interceptor | Fast pursuit car with extra weight |
| Porter panel van | Heavy body and a wide turn |
| Summit rally | Quick changes of direction |
| Midtown taxi | Responsive steering for city streets |
| BW 27 coupe | Fastest launch and highest top speed |
| Recovery van | Heavy service vehicle with a slow launch |
| Hauler box truck | Slow acceleration with a tall freight box |
| Quarry tipper truck | The heaviest vehicle in the street fleet |
| Coast estate | Roof carrier and balanced steering |
| Trail pickup | An open bed and more power than the two delivery trucks |

The pink No. 19 remains the main car. It has new Club 19 badges, hood vents and lower front lights. The fleet has new brick bodywork, model-specific trim, moving wheels and wipers, brake lights, different engine pitches and weight-sensitive collisions. Special vehicles in scripted arrest and emergency scenes stay under scene control.

## City streets

The main grid has 32-stud roads, up from 28. At signalised four-way intersections the lamps and drivers use the same clock. The amber interval lasts two seconds, followed by two seconds of red for both directions. Traffic already inside the junction continues through. Other junctions retain give-way behaviour. Look for the black BW plates with the blue chequered strip on both ends of street vehicles.

## Meet at the entrance

While exploring on foot, use **Phone → Calls** to ask your companion to **Go explore**. When they call about Pixel Arcade or Bean Street, answer and choose **I’m on my way**. They will be waiting at the venue as soon as you accept. You can also send **Messages → Invite to Pixel Arcade** and choose **Route to Pixel Arcade** when they reply.

Park and step out with **G**. Walk up to your companion at the entrance to start the reunion. If you missed a pickup and they are still upset, they keep their distance. Otherwise you walk in arm in arm. **F** skips the shot. To call off the plan, open **Messages → Cancel meetup**. Stranded companions still need a pickup first.

Enter alone for a practice game with Coach Kai. Practice leaves the rivalry record untouched. To play against Eliza or Emette, enter together.

## Departures

Choose **Phone → Hangars → Passenger terminal → Route to glass doors**. Stop, step out with **G** and approach the glass on foot. The camera follows you inside as the doors open. At the desk you can check in, tag a bag and board BW019 as a passenger, or walk back outside. The crew handles the flight. You can also check in by phone from a stopped car at the airport.

## Walk into Pit Stop

Choose **Phone → Contacts → Mechanic** for directions. Park, press **G** to step out, then walk through the centre of the entrance. The owner greets you. Choose **Customise my car** to toss over the keys and watch the worker reverse into Bay 02. The shutter and service bay appear in the cinematic and editor. The bay is a staged workshop for your personal car. Your car stays parked outside during the visit.

Rotate the car, pick colours, choose a livery and add parts. Check the total and select **Fit parts** to save. **Cancel** returns to the counter without a charge. Reduced motion goes directly to the editor.

## At the counter

Browse Bean Street, Fresh Market or Sunrise Bakery for eight items apiece. The product image comes from the same 3D model used at pickup. Select an item or use **+** and **−** to adjust quantities. A mixed order shows one sample per product on the tray. Quantities, cost and benefits apply to the whole order. Food restores health on checkout and the mechanic restores car health. **Phone → BrickBank** keeps your last 12 receipts. The boardwalk stalls also have menus.

## Endings

A fatal crash, zero health during a police encounter and choosing to stay in Cell 08 have separate scenes. The new dialogue is captioned with environmental sound effects. Use the skip control to jump to the result. Ordinary arrests still lead to booking.

## Take a car on the street

1. Stop and press **G** to get out. Walk into view of a nearby driver. Use **J** or tap the prompt to flag down moving traffic.
2. Approach the driver’s door. Use **J** to try the door. If the driver resists, press **J** again when the marker reaches green. An officer requires two successful pulls. **Esc** backs out.
3. Watch for the passenger to board. Leave early and the return scene depends on what happened. Come back slowly to pick them up.
4. **WASD** drives, **Space** brakes or drifts and **C** switches the camera. Walk back to the parked No. 19 and use **J** to reclaim it.

Ordinary contact with traffic leaves the police alert unchanged. Driving into a patrol car or trying to take one can trigger a pursuit. The police can still respond to other crimes. Taking the mission coupe breaks cover and resets the stakeout. Borrowed cars last for the drive. The regular save keeps the original car’s condition.

## Street and story changes

- Drivers check following distances, take turns at intersections and slow for hazards. Pedestrians watch traffic. The walk cycle uses [CMU motion capture 02_01](https://github.com/una-dinosauria/cmu-mocap/blob/master/data/002/02_01.bvh) in [Bruce Hahne’s conversion](https://github.com/una-dinosauria/cmu-mocap/blob/master/READMEFIRST.txt). The steering arms use a two-joint solver.
- The preview includes dedicated success, lockout and police takeover scenes, six pickup scenarios, a storm drive and a car blast. Speech timing follows existing recordings and adds reaction pauses.
- Rain, snow, visibility, wet roads and traction blend over time. The renderer adds moulded surface grain, instanced road studs, sky scattering, volumetric clouds, lightning, GPU precipitation, bloom, light shafts and colour grading. Wet roads use planar reflections with extra screen-space reflections on desktop. Reduced motion disables speed blur and lightning.
- Shopfronts have modular trim and signs. Pavements have old gum marks. Loose bricks spin, bounce and settle using box inertia, contact impulses and a limited pair collision pass. Vehicle handling remains an arcade model.

## Testing and follow-up

The browser tests cover vehicle selection, traffic, takeovers, passenger return, police alerts, service vehicles, chapters, cases, dialogue intervals and weather transitions. Remaining checks include physical phones, low-end GPUs, longer city drives and a listening pass for every scene. No new voice recordings were added.

## Camera and material pass

- Getting in or out keeps the gameplay renderer active. The camera blends between walking and driving positions, without the side close-up, zoom or film depth of field. The door, figure and jump animations still play. Directional key presses carry into the next movement. The headlights fade, and narrow portrait screens get extra time to cover the longer camera distance.
- Resistance and takeover outcomes keep their custom camera work with road lighting. Leaving a kiosk or a contested door eases back to the moving walking camera.
- Shop, arcade, home and bank entrances now follow the door opening. The camera moves under the frame and settles into the interior view. Leaving a home goes directly through the exit without a second departure sequence. Conversations and story events retain their own shots.
- Near vehicles have more detailed wheel hardware, instanced fasteners and tread, bevelled body panels and clear coat. Door handles and frames use the same moulding treatment. The sky uses distinct air and aerosol paths. Shadow softness and strength respond to cloud cover. Ambient occlusion and height-dependent haze run in the gameplay pass. The existing ACES filmic curve, emissive bloom and speed blur have been retained with adjustments to grading and highlight isolation.
- Windscreen reflections trace one bounce against nearby simplified building volumes. Wet streets combine planar reflection with a desktop screen-space trace. There is no full-scene triangle path tracer. Coarse-pointer devices use fewer samples, fewer building volumes and lighter geometry.

The automated transition checks exercise seat changes at 30 and 144 simulated updates per second, plus doorway and kiosk handoffs on desktop and portrait layouts. These are simulation and rendering checks. They do not measure frame rate on a physical phone.

## Weather and roads

Open **Phone → Weather → Auto** for changing skies. A new automatic forecast starts clear for 40–90 seconds of outdoor play. Later spells last 45–135 seconds, with shorter storms of 30–75 seconds. Rain can turn into a storm or ease into fog, wind or clear skies. The forecast pauses on Glacier Point, where Auto keeps snow. Selecting an individual weather type holds it until you choose Auto again.

Roads have a matte grain, brick seams and subtle tyre wear. Rain and storms add reflections. As rain eases off, only the puddles stay glossy. Those patches reduce tyre grip and shrink as they dry over about half a minute, faster in heat or wind. Wipers move with rainfall. Clouds build ahead of an automatic front, and fog leaves the nearest 98 studs clear of dense distance fog. Snow still affects grip. The storm preview starts with Storm selected.

## Airports

Driving past the terminals or hangars in Midtown or FUNLUND no longer brings up a flight shortcut. **G** or the seat button operates the car doors. On foot, use **F** beside a specific aircraft to board as pilot. A nearby companion can join the boarding scene. Air Sim is still available from the map.

For a passenger trip, open **Phone → Hangars → Passenger terminal**, route to check-in and stop in the car. Check in, optionally check a suitcase and choose **Board as passenger**. The Chapter II menu also has **Fly BW019** for a direct preview with a checked suitcase.

### BW019 passenger journey

Allow 55 seconds of game time for the full trip. The crew handles takeoff, flight and landing. The same passenger models move from Gate 19 to assigned seats and into arrivals. The sequence shows selected passengers on the stairs in each direction. A full trip collects the checked bag at Belt 03, then the camera moves into the destination city. The return trip uses the Midtown destination and its own announcement.

- **Space or Enter** skips boarding and takeoff.
- **C** switches among the cabin, rear wing and forward window during cruise. Choosing a view takes over from the automatic camera cuts.
- **G or Escape** jumps to the destination. If you skip baggage claim, collect a tagged suitcase in the Passenger terminal menu. Reduced motion uses a shorter window flight with the same manual baggage collection.
- Touch controls give the same skip and camera choices. Flight controls remain unavailable on this passenger route.

### City and rendering changes

- Nearby windscreen rays test actual rectangular facade triangles and their colours. Distant buildings use simple volumes. The scene does not trace every triangle or multiple bounces.
- The terminal floors use separate planar reflections. Procedural instances repeat gate, runway, cabin and carousel lights. Emissive bloom and depth-limited scattering around nearby lights run alongside the outdoor sun shafts. Up to six nearby lights contribute to local scattering on desktop and three on touch layouts.
- Shopfronts have fluted fixtures, lenses and stud rows. Residents have higher-resolution curved heads and hair. Repeated components share geometry. Detail and passenger counts scale down on touch devices.
- Drivers account for projected crossing times, pedestrians moving into the lane, and braking distance in wet weather. Pedestrians slow behind neighbours. Loose bricks test oriented box contacts and exchange normal, angular and friction impulses. Shrinking pieces leave the pair solver during their final fade.
- The two leads blend the existing CMU walk sample into their movement and use a shoulder reach for the ticket scan. Existing dialogue received additional filtering and dynamics processing. The 226 analysed clips have audio-derived mouth cues. New airport audio includes announcements, concourse ambience and jet sounds. Mouth cues estimate shapes from the sound and do not constitute a phoneme-by-phoneme transcription.

### Verification

The automated checks cover desktop and simulated portrait touch layouts, both flight directions, window and cabin cameras, pilot separation, bag handling, city traffic, brick contacts, all seven weather modes and the pause before the birthday drive reply. The bundled Chapter II preview was also tested in Chrome. Physical phone performance and perfect lip alignment for every recording remain unverified.
