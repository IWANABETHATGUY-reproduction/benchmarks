import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4645 } from '../c46/c4645';
import { Component4646 } from '../c46/c4646';
import { Component4647 } from '../c46/c4647';

interface Item1548<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1548 { Compact, Expanded, Hidden }

export interface Component1548Props extends BaseProps {
  label?: string;
  initialMode?: Mode1548;
  children?: ReactNode;
}

function computeItems1548(seed: number, size: number): Item1548[] {
  const items: Item1548[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 747) % 997 });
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

export function Component1548({ id, depth, className, onSelect, label = 'Component 1548', initialMode = Mode1548.Compact }: Component1548Props) {
  const [mode, setMode] = useState<Mode1548>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1548(747, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1548.Compact ? Mode1548.Expanded : Mode1548.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1548.Hidden) return null;

  return (
    <section className={classNames('component-1548', className, mode === Mode1548.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1548.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4645 id={id + '-4645'} depth={depth + 1} onSelect={onSelect} />
        <Component4646 id={id + '-4646'} depth={depth + 1} onSelect={onSelect} />
        <Component4647 id={id + '-4647'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
