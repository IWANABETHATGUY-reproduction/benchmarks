import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2059 } from '../c20/c2059';
import { Component2060 } from '../c20/c2060';
import { Component2061 } from '../c20/c2061';

interface Item686<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode686 { Compact, Expanded, Hidden }

export interface Component686Props extends BaseProps {
  label?: string;
  initialMode?: Mode686;
  children?: ReactNode;
}

function computeItems686(seed: number, size: number): Item686[] {
  const items: Item686[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 166) % 997 });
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

export function Component686({ id, depth, className, onSelect, label = 'Component 686', initialMode = Mode686.Compact }: Component686Props) {
  const [mode, setMode] = useState<Mode686>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems686(166, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode686.Compact ? Mode686.Expanded : Mode686.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode686.Hidden) return null;

  return (
    <section className={classNames('component-686', className, mode === Mode686.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode686.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2059 id={id + '-2059'} depth={depth + 1} onSelect={onSelect} />
        <Component2060 id={id + '-2060'} depth={depth + 1} onSelect={onSelect} />
        <Component2061 id={id + '-2061'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
