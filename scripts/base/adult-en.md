# Robotics adult EN scripts (23 videos). Intro "Hi, I'm Najm." Each ends with a tagline sentence, then "Try the lesson." Ids are the video stems (ohm ... kal).

ohm (Ohm's law and resistors)
Hi, I'm Najm. Ohm's law is the most important rule in electronics. Voltage pushes current, resistance holds it back, and voltage equals current times resistance. An LED has no resistance of its own, so on a bare battery it draws too much current and burns out in a second. A resistor in series limits that current. With 5 volts, an LED that drops 2 volts and 20 milliamps, subtract and divide: about 150 ohms. Know this law and you can size any resistor. Try the lesson.

brd (breadboard basics)
Hi, I'm Najm. A breadboard lets you build circuits with no soldering. Hidden metal strips join the holes: the long side rails carry power and ground, and each short column of five holes is connected. The center gap splits the two halves, so a chip can sit across it without shorting its pins. Made a mistake? Pull the wire and move it. Fast to build, safe to change. Try the lesson.

sig (digital vs analog signals)
Hi, I'm Najm. A digital signal has two states, on or off, one or zero, like a button that is pressed or not. An analog signal can take any value in a range, like a light sensor from darkness to bright sun. Arduino reads analog inputs on pins A0 to A5 and turns them into a number from 0 to 1023. Digital is a light switch. Analog is a dimmer knob. Two kinds of signal, one world to measure. Try the lesson.

pwm (PWM and duty cycle)
Hi, I'm Najm. How do you get an analog effect from a digital pin? Switch it on and off hundreds of times a second. The fraction of time it stays on is the duty cycle. At 25 percent an LED is dim or a motor is slow, at 100 percent it is full power. Your eye only sees the average. On Arduino, the tilde pins do this with analogWrite, using a value from 0 to 255. Fast switching, smooth control. Try the lesson.

bus (UART, I2C and SPI)
Hi, I'm Najm. Chips talk over buses, and three are everywhere. UART uses two wires between two devices, one sends and one receives. I2C uses two shared wires, data and clock, and every device has its own address, so many sensors share one line. SPI uses four wires and runs faster, which suits displays and memory cards. One simple device, use UART. Many sensors, use I2C. Maximum speed, use SPI. Three buses, one rule of thumb. Try the lesson.

mot (motors and drivers)
Hi, I'm Najm. An Arduino pin gives about 20 milliamps, and a small motor needs hundreds. Wire the motor straight to the pin and you can destroy the board. Use a motor driver instead. A transistor handles one direction, and an H-bridge like the L298N reverses direction and sets speed with PWM. Give the motor its own supply, and join the grounds. Never power a motor from a pin. Try the lesson.

pwr (power and safety rules)
Hi, I'm Najm. Four rules keep your boards alive. First, Arduino logic is 5 volts, but Raspberry Pi pins are 3.3 volts and cannot take 5, so use a level shifter or a voltage divider. Second, check polarity before you power on. Third, never connect 5 volts straight to ground, that is a short circuit. Fourth, unplug the power before you change any wire. Simple rules, no burnt boards. Try the lesson.

btn (buttons, pull-ups and debounce)
Hi, I'm Najm. A button looks simple, but it has two tricks. First, an unconnected input floats and reads random values. A pull-up resistor holds it high, and pressing the button pulls it to ground. Arduino and Raspberry Pi both have built-in pull-ups. Second, a real button bounces, so one press can read as ten. Debouncing means waiting a few milliseconds before the next read. One small button, two big lessons. Try the lesson.

nlt (build a night light)
Hi, I'm Najm. Let's build a night light that turns itself on in the dark. You need an Arduino, a light sensor, two resistors, an LED, and wires. The sensor's resistance changes with brightness, so with a resistor it forms a voltage divider, and pin A0 reads the middle point. Bright room, high reading. Dark room, low reading. The LED then fades in with PWM. Your first device that reacts to the world on its own. Try the lesson.

prn (your first Python program)
Hi, I'm Najm. Your first line of Python is print. Type print, then parentheses, then your text in quotes, and run it. The computer runs commands one after another, exactly as written, so one wrong letter gives an error. Do not fear error messages, they point to the problem. All programming starts with simple, precise steps. You just made the computer talk. Try the lesson.

var (variables and naming)
Hi, I'm Najm. A variable is a name that holds a value, like speed equals 100. After that, writing speed gives you 100, and changing it updates everywhere. Real programs track values that change, like a robot's speed, a sensor reading, or battery charge. Choose clear names, because engineers read code more than they write it. A good name explains itself. Try the lesson.

loo (loops, for and while)
Hi, I'm Najm. A loop repeats work without extra lines. A for loop runs a set number of times, so printing a hundred stars takes one loop, not a hundred lines. A while loop runs as long as its condition is true, like keep reading while the sensor sees the line. A robot is a loop that reads, decides and moves, dozens of times a second. Beware the infinite loop. Write once, repeat forever. Try the lesson.

fun (functions, your own commands)
Hi, I'm Najm. A function is a group of lines with one name. Write def, the name, and the lines inside. Then calling the name runs them all. Functions can take inputs and return results, like giving a distance and getting back whether the path is safe. They keep code tidy and easy to change. Define once, use anywhere. Try the lesson.

gio (GPIO, blink an LED on the Pi)
Hi, I'm Najm. GPIO pins connect the Raspberry Pi to the real world. With the gpiozero library, you define an LED on pin 17, then call on and off. Put those two lines in a loop with a short delay and it blinks. The first time code you wrote lights a real LED, you remember it. Two lines, one real blink. Try the lesson.

inp (button input, reading the world)
Hi, I'm Najm. So far we sent signals out. Now we read one in. With gpiozero, you define a button on a pin, and is pressed gives yes or no. Call wait for press, then turn on the LED, and you have a light switch in a few lines. Remember the pull-up and debounce from the button lesson. Reading the world is the start of every interaction. Try the lesson.

prk (parking sensor with ultrasonic)
Hi, I'm Najm. Let's build a parking sensor like the one in a car. You need an Arduino, an ultrasonic sensor, a buzzer and an LED. The sensor sends a pulse of sound and times the echo. Distance equals time times the speed of sound, divided by two, because the pulse went out and back. The closer the object, the faster the buzzer beeps. The same time of flight idea that spacecraft radar uses. Try the lesson.

lnf (line-following robot)
Hi, I'm Najm. Let's build a robot that follows a line. You need an Arduino, two infrared sensors, a motor driver, two motors with wheels, a chassis and a battery. The sensors see the dark line. Left sensor on the line, steer left. Right sensor on the line, steer right. Both on the line, go straight. It decides again dozens of times a second. Sense, decide, move. Try the lesson.

tpl (Pi temperature logger)
Hi, I'm Najm. Let's build a logger that works on its own. You need a Raspberry Pi, a DHT22 sensor and a resistor. Every minute the Pi reads the sensor and writes the time, temperature and humidity to a file. After a few days, plot the data and see when it gets hot or cold. Satellites do the same: sense, timestamp, store, analyze. Your small project is a telemetry system. Try the lesson.

cam (Pi camera alarm)
Hi, I'm Najm. Let's build a camera alarm. You need a Raspberry Pi and a camera. The program takes a picture, compares it with the last one, and counts the pixels that changed. If many changed, something moved, so it saves a photo and lights an LED or sounds a buzzer. This is your first step into computer vision. Compare, count, react. Try the lesson.

can (CanSat telemetry)
Hi, I'm Najm. A CanSat is a satellite the size of a soda can. In competitions it is launched on a small rocket and lands on a parachute. We build the idea: an Arduino reads pressure, temperature and acceleration, and sends a line of data by radio every second. Sense, store, transmit, analyze on the ground. The full telemetry cycle, in your hands. Try the lesson.

pid (PID control)
Hi, I'm Najm. Proportional control pushes harder the farther you are from the target. But it overshoots and wobbles. That is why we use PID. Proportional pushes toward the target, derivative calms the wobble, and integral removes the small leftover error. To tune, raise P until it wobbles, add D to settle it, then add a touch of I. The same idea steadies robot arms, drones and spacecraft. Push, damp, correct. Try the lesson.

irq (interrupts and timers)
Hi, I'm Najm. Polling asks the sensor again and again, wastes time, and can miss fast events. An interrupt wakes your code the instant an event happens, like counting every pulse from a wheel sensor. A timer gives you a precise tick, such as one every millisecond. The golden rule: keep interrupt code short. Set a flag and do the real work in the main loop. Never miss an event. Try the lesson.

kal (Kalman filter)
Hi, I'm Najm. Every sensor has error. An inertial unit drifts and GPS jumps. A Kalman filter keeps a belief about the true state and how unsure it is. It predicts with a motion model, then corrects with each new reading, trusting each source by its accuracy. The result is smoother and more accurate than any single sensor. Rockets and self-driving cars use it. Weigh every clue by how much you trust it. Try the lesson.
