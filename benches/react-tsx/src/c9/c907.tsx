import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2722 } from '../c27/c2722';
import { Component2723 } from '../c27/c2723';
import { Component2724 } from '../c27/c2724';

interface Item907<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode907 { Compact, Expanded, Hidden }

export interface Component907Props extends BaseProps {
  label?: string;
  initialMode?: Mode907;
  children?: ReactNode;
}

function computeItems907(seed: number, size: number): Item907[] {
  const items: Item907[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 801) % 997 });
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

export function Component907({ id, depth, className, onSelect, label = 'Component 907', initialMode = Mode907.Compact }: Component907Props) {
  const [mode, setMode] = useState<Mode907>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems907(801, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode907.Compact ? Mode907.Expanded : Mode907.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode907.Hidden) return null;

  return (
    <section className={classNames('component-907', className, mode === Mode907.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode907.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2722 id={id + '-2722'} depth={depth + 1} onSelect={onSelect} />
        <Component2723 id={id + '-2723'} depth={depth + 1} onSelect={onSelect} />
        <Component2724 id={id + '-2724'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
