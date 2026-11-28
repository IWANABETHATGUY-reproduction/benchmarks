import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4312 } from '../c43/c4312';
import { Component4313 } from '../c43/c4313';
import { Component4314 } from '../c43/c4314';

interface Item1437<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1437 { Compact, Expanded, Hidden }

export interface Component1437Props extends BaseProps {
  label?: string;
  initialMode?: Mode1437;
  children?: ReactNode;
}

function computeItems1437(seed: number, size: number): Item1437[] {
  const items: Item1437[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 674) % 997 });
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

export function Component1437({ id, depth, className, onSelect, label = 'Component 1437', initialMode = Mode1437.Compact }: Component1437Props) {
  const [mode, setMode] = useState<Mode1437>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1437(674, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1437.Compact ? Mode1437.Expanded : Mode1437.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1437.Hidden) return null;

  return (
    <section className={classNames('component-1437', className, mode === Mode1437.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1437.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4312 id={id + '-4312'} depth={depth + 1} onSelect={onSelect} />
        <Component4313 id={id + '-4313'} depth={depth + 1} onSelect={onSelect} />
        <Component4314 id={id + '-4314'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
