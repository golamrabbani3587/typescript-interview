Topic table — What, Why, and How (TypeScript-focused)
Below is a compact, practical table of the key TypeScript/ES6 topics we used or should learn next. For each topic I show what it is, why it matters, and how to use it (short code or usage tip). Use this as a quick reference while you build and refactor the Task Manager.
Topic	What	Why	How (short example / usage)
Interface	Describe object shape at compile time.	Enforces contracts, IDE autocompletion.	interface User { id:number; name:string }
Type alias	Name a type (primitive, union, tuple...).	More flexible than interfaces in some cases.	`type ID = number
Enum	Named constants.	Safer than string literals for limited choices.	enum Status { PENDING='pending' }
Class & Constructor	OOP blueprint with state & behavior.	Encapsulates logic and default values.	class Task { constructor(public id:number, public title:string){} }
Readonly & Optional (?)	Mark immutable or optional fields.	Prevent bugs and express intent in types.	readonly id:number; description?:string;
Generics	Reusable, type-safe functions/classes.	Build flexible libs without losing type safety.	function id<T>(x:T):T { return x }
Utility Types (Partial / Pick / Omit / Record)	Predefined type transforms.	Quick, DRY type manipulation.	Partial<User>, Pick<User,'id'>, Omit<User,'email'>
Mapped & Conditional Types	Create new types from existing ones.	Powerful compile-time transformations.	type ReadonlyT<T>= { readonly [K in keyof T]: T[K] }
keyof / typeof / infer	Type-level reflection & extraction.	Build generic libraries and safe helpers.	type K = keyof User;
Union & Intersection	Combine types (A	B, A&B).	Represent multiple possible shapes.
Type Guards / Narrowing	Runtime check to narrow types.	Avoid any and runtime errors.	if (typeof x === 'string') { /* x: string */ }
Async / Await & Promises	Handle async code clearly.	Avoid callback hell; readable flow.	const res = await fetchData();
Error handling (try/catch + custom errors)	Structured error flow.	Fail fast & give meaningful messages.	throw new ValidationError('...')
Modules (ESM import/export)	Organize code into files.	Encapsulation and reuse.	export class Task{}; import {Task} from './task'
Higher-Order Functions (HOF)	Functions that return/take functions.	Compose behavior, reuse logic.	const withLog = (fn) => (...a)=>{console.log(a); return fn(...a)}
Currying / Partial application	Pre-fill function arguments.	Create specialized functions from general ones.	const add5 = add.bind(null,5)
Tuple vs Array	Fixed-length typed array vs flexible array.	Model fixed-structure data.	type Pair = [number,string];
Map & Set	Collection types for performance/uniqueness.	Fast lookups, no duplicates.	const m = new Map<string,User>();
Proxy & Reflect	Intercept object operations.	Cross-cutting concerns (validation, logging).	new Proxy(obj, { get(t,k){...} })
Decorators (advanced / TS experimental)	Metadata on classes/properties/methods.	Build frameworks (NestJS uses them).	@Controller() class C {} (enable experimentalDecorators)
Dependency Injection (pattern)	Provide dependencies externally.	Decouples modules, testable code.	Use constructor injection patterns or DI frameworks
Request-scoped / Singleton patterns	Control lifecycle and instantiation.	Efficiency vs per-request isolation (NestJS context).	@Injectable({scope: Scope.REQUEST}) in NestJS
Type-safe Repository/Service interface	Interface for persistence layer.	Swap implementations (in-memory → DB) easily.	interface Repo<T>{ find():T[]; save(t:T):T }
Testing types (mocks & typed stubs)	Strongly-typed tests.	Catch contract violations at compile time.	const mockRepo: Partial<Repo<Task>> = { find: ()=>[] }
Utility: ReadonlyArray / Immutable patterns	Prevent accidental mutation.	Safer concurrency and fewer bugs.	readonly string[] or as const