import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1027 } from '../c10/c1027';
import { Component1028 } from '../c10/c1028';
import { Component1029 } from '../c10/c1029';

interface Item342<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode342 { Compact, Expanded, Hidden }

export interface Component342Props extends BaseProps {
  label?: string;
  initialMode?: Mode342;
  children?: ReactNode;
}

function computeItems342(seed: number, size: number): Item342[] {
  const items: Item342[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 638) % 997 });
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

export function Component342({ id, depth, className, onSelect, label = 'Component 342', initialMode = Mode342.Compact }: Component342Props) {
  const [mode, setMode] = useState<Mode342>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems342(638, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode342.Compact ? Mode342.Expanded : Mode342.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode342.Hidden) return null;

  return (
    <section className={classNames('component-342', className, mode === Mode342.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode342.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1027 id={id + '-1027'} depth={depth + 1} onSelect={onSelect} />
        <Component1028 id={id + '-1028'} depth={depth + 1} onSelect={onSelect} />
        <Component1029 id={id + '-1029'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
