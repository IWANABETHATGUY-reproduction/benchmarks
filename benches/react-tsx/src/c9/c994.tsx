import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2983 } from '../c29/c2983';
import { Component2984 } from '../c29/c2984';
import { Component2985 } from '../c29/c2985';

interface Item994<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode994 { Compact, Expanded, Hidden }

export interface Component994Props extends BaseProps {
  label?: string;
  initialMode?: Mode994;
  children?: ReactNode;
}

function computeItems994(seed: number, size: number): Item994[] {
  const items: Item994[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 273) % 997 });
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

export function Component994({ id, depth, className, onSelect, label = 'Component 994', initialMode = Mode994.Compact }: Component994Props) {
  const [mode, setMode] = useState<Mode994>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems994(273, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode994.Compact ? Mode994.Expanded : Mode994.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode994.Hidden) return null;

  return (
    <section className={classNames('component-994', className, mode === Mode994.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode994.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2983 id={id + '-2983'} depth={depth + 1} onSelect={onSelect} />
        <Component2984 id={id + '-2984'} depth={depth + 1} onSelect={onSelect} />
        <Component2985 id={id + '-2985'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
