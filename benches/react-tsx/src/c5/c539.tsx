import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1618 } from '../c16/c1618';
import { Component1619 } from '../c16/c1619';
import { Component1620 } from '../c16/c1620';

interface Item539<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode539 { Compact, Expanded, Hidden }

export interface Component539Props extends BaseProps {
  label?: string;
  initialMode?: Mode539;
  children?: ReactNode;
}

function computeItems539(seed: number, size: number): Item539[] {
  const items: Item539[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 682) % 997 });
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

export function Component539({ id, depth, className, onSelect, label = 'Component 539', initialMode = Mode539.Compact }: Component539Props) {
  const [mode, setMode] = useState<Mode539>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems539(682, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode539.Compact ? Mode539.Expanded : Mode539.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode539.Hidden) return null;

  return (
    <section className={classNames('component-539', className, mode === Mode539.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode539.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1618 id={id + '-1618'} depth={depth + 1} onSelect={onSelect} />
        <Component1619 id={id + '-1619'} depth={depth + 1} onSelect={onSelect} />
        <Component1620 id={id + '-1620'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
