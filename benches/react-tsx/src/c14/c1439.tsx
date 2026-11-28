import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4318 } from '../c43/c4318';
import { Component4319 } from '../c43/c4319';
import { Component4320 } from '../c43/c4320';

interface Item1439<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1439 { Compact, Expanded, Hidden }

export interface Component1439Props extends BaseProps {
  label?: string;
  initialMode?: Mode1439;
  children?: ReactNode;
}

function computeItems1439(seed: number, size: number): Item1439[] {
  const items: Item1439[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 129) % 997 });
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

export function Component1439({ id, depth, className, onSelect, label = 'Component 1439', initialMode = Mode1439.Compact }: Component1439Props) {
  const [mode, setMode] = useState<Mode1439>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1439(129, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1439.Compact ? Mode1439.Expanded : Mode1439.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1439.Hidden) return null;

  return (
    <section className={classNames('component-1439', className, mode === Mode1439.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1439.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4318 id={id + '-4318'} depth={depth + 1} onSelect={onSelect} />
        <Component4319 id={id + '-4319'} depth={depth + 1} onSelect={onSelect} />
        <Component4320 id={id + '-4320'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
