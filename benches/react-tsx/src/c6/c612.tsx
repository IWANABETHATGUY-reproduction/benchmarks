import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1837 } from '../c18/c1837';
import { Component1838 } from '../c18/c1838';
import { Component1839 } from '../c18/c1839';

interface Item612<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode612 { Compact, Expanded, Hidden }

export interface Component612Props extends BaseProps {
  label?: string;
  initialMode?: Mode612;
  children?: ReactNode;
}

function computeItems612(seed: number, size: number): Item612[] {
  const items: Item612[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 272) % 997 });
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

export function Component612({ id, depth, className, onSelect, label = 'Component 612', initialMode = Mode612.Compact }: Component612Props) {
  const [mode, setMode] = useState<Mode612>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems612(272, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode612.Compact ? Mode612.Expanded : Mode612.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode612.Hidden) return null;

  return (
    <section className={classNames('component-612', className, mode === Mode612.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode612.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1837 id={id + '-1837'} depth={depth + 1} onSelect={onSelect} />
        <Component1838 id={id + '-1838'} depth={depth + 1} onSelect={onSelect} />
        <Component1839 id={id + '-1839'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
