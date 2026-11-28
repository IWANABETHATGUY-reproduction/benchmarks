import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4492 } from '../c44/c4492';
import { Component4493 } from '../c44/c4493';
import { Component4494 } from '../c44/c4494';

interface Item1497<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1497 { Compact, Expanded, Hidden }

export interface Component1497Props extends BaseProps {
  label?: string;
  initialMode?: Mode1497;
  children?: ReactNode;
}

function computeItems1497(seed: number, size: number): Item1497[] {
  const items: Item1497[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 354) % 997 });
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

export function Component1497({ id, depth, className, onSelect, label = 'Component 1497', initialMode = Mode1497.Compact }: Component1497Props) {
  const [mode, setMode] = useState<Mode1497>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1497(354, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1497.Compact ? Mode1497.Expanded : Mode1497.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1497.Hidden) return null;

  return (
    <section className={classNames('component-1497', className, mode === Mode1497.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1497.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4492 id={id + '-4492'} depth={depth + 1} onSelect={onSelect} />
        <Component4493 id={id + '-4493'} depth={depth + 1} onSelect={onSelect} />
        <Component4494 id={id + '-4494'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
