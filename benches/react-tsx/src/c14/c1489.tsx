import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4468 } from '../c44/c4468';
import { Component4469 } from '../c44/c4469';
import { Component4470 } from '../c44/c4470';

interface Item1489<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1489 { Compact, Expanded, Hidden }

export interface Component1489Props extends BaseProps {
  label?: string;
  initialMode?: Mode1489;
  children?: ReactNode;
}

function computeItems1489(seed: number, size: number): Item1489[] {
  const items: Item1489[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 681) % 997 });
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

export function Component1489({ id, depth, className, onSelect, label = 'Component 1489', initialMode = Mode1489.Compact }: Component1489Props) {
  const [mode, setMode] = useState<Mode1489>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1489(681, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1489.Compact ? Mode1489.Expanded : Mode1489.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1489.Hidden) return null;

  return (
    <section className={classNames('component-1489', className, mode === Mode1489.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1489.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4468 id={id + '-4468'} depth={depth + 1} onSelect={onSelect} />
        <Component4469 id={id + '-4469'} depth={depth + 1} onSelect={onSelect} />
        <Component4470 id={id + '-4470'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
