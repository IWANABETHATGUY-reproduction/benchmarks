import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3133 } from '../c31/c3133';
import { Component3134 } from '../c31/c3134';
import { Component3135 } from '../c31/c3135';

interface Item1044<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1044 { Compact, Expanded, Hidden }

export interface Component1044Props extends BaseProps {
  label?: string;
  initialMode?: Mode1044;
  children?: ReactNode;
}

function computeItems1044(seed: number, size: number): Item1044[] {
  const items: Item1044[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 785) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component1044({ id, depth, className, onSelect, label = 'Component 1044', initialMode = Mode1044.Compact }: Component1044Props) {
  const [mode, setMode] = useState<Mode1044>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1044(785, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1044.Compact ? Mode1044.Expanded : Mode1044.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1044.Hidden) return null;

  return (
    <section className={classNames('component-1044', className, mode === Mode1044.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1044.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3133 id={id + '-3133'} depth={depth + 1} onSelect={onSelect} />
        <Component3134 id={id + '-3134'} depth={depth + 1} onSelect={onSelect} />
        <Component3135 id={id + '-3135'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
