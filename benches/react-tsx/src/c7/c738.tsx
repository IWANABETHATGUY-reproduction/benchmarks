import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2215 } from '../c22/c2215';
import { Component2216 } from '../c22/c2216';
import { Component2217 } from '../c22/c2217';

interface Item738<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode738 { Compact, Expanded, Hidden }

export interface Component738Props extends BaseProps {
  label?: string;
  initialMode?: Mode738;
  children?: ReactNode;
}

function computeItems738(seed: number, size: number): Item738[] {
  const items: Item738[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 692) % 997 });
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

export function Component738({ id, depth, className, onSelect, label = 'Component 738', initialMode = Mode738.Compact }: Component738Props) {
  const [mode, setMode] = useState<Mode738>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems738(692, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode738.Compact ? Mode738.Expanded : Mode738.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode738.Hidden) return null;

  return (
    <section className={classNames('component-738', className, mode === Mode738.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode738.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2215 id={id + '-2215'} depth={depth + 1} onSelect={onSelect} />
        <Component2216 id={id + '-2216'} depth={depth + 1} onSelect={onSelect} />
        <Component2217 id={id + '-2217'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
