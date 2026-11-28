import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1525 } from '../c15/c1525';
import { Component1526 } from '../c15/c1526';
import { Component1527 } from '../c15/c1527';

interface Item508<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode508 { Compact, Expanded, Hidden }

export interface Component508Props extends BaseProps {
  label?: string;
  initialMode?: Mode508;
  children?: ReactNode;
}

function computeItems508(seed: number, size: number): Item508[] {
  const items: Item508[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 897) % 997 });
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

export function Component508({ id, depth, className, onSelect, label = 'Component 508', initialMode = Mode508.Compact }: Component508Props) {
  const [mode, setMode] = useState<Mode508>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems508(897, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode508.Compact ? Mode508.Expanded : Mode508.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode508.Hidden) return null;

  return (
    <section className={classNames('component-508', className, mode === Mode508.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode508.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1525 id={id + '-1525'} depth={depth + 1} onSelect={onSelect} />
        <Component1526 id={id + '-1526'} depth={depth + 1} onSelect={onSelect} />
        <Component1527 id={id + '-1527'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
