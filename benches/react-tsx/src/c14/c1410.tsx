import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4231 } from '../c42/c4231';
import { Component4232 } from '../c42/c4232';
import { Component4233 } from '../c42/c4233';

interface Item1410<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1410 { Compact, Expanded, Hidden }

export interface Component1410Props extends BaseProps {
  label?: string;
  initialMode?: Mode1410;
  children?: ReactNode;
}

function computeItems1410(seed: number, size: number): Item1410[] {
  const items: Item1410[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 909) % 997 });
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

export function Component1410({ id, depth, className, onSelect, label = 'Component 1410', initialMode = Mode1410.Compact }: Component1410Props) {
  const [mode, setMode] = useState<Mode1410>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1410(909, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1410.Compact ? Mode1410.Expanded : Mode1410.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1410.Hidden) return null;

  return (
    <section className={classNames('component-1410', className, mode === Mode1410.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1410.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4231 id={id + '-4231'} depth={depth + 1} onSelect={onSelect} />
        <Component4232 id={id + '-4232'} depth={depth + 1} onSelect={onSelect} />
        <Component4233 id={id + '-4233'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
