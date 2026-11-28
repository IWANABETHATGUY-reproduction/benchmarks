import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3520 } from '../c35/c3520';
import { Component3521 } from '../c35/c3521';
import { Component3522 } from '../c35/c3522';

interface Item1173<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1173 { Compact, Expanded, Hidden }

export interface Component1173Props extends BaseProps {
  label?: string;
  initialMode?: Mode1173;
  children?: ReactNode;
}

function computeItems1173(seed: number, size: number): Item1173[] {
  const items: Item1173[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 445) % 997 });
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

export function Component1173({ id, depth, className, onSelect, label = 'Component 1173', initialMode = Mode1173.Compact }: Component1173Props) {
  const [mode, setMode] = useState<Mode1173>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1173(445, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1173.Compact ? Mode1173.Expanded : Mode1173.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1173.Hidden) return null;

  return (
    <section className={classNames('component-1173', className, mode === Mode1173.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1173.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3520 id={id + '-3520'} depth={depth + 1} onSelect={onSelect} />
        <Component3521 id={id + '-3521'} depth={depth + 1} onSelect={onSelect} />
        <Component3522 id={id + '-3522'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
